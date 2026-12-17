System Design Case 5: Rate Limiter Service
==========================================

This is one of the worked cases from :doc:`system_design`. That page explains the five-step method and the toolkit, and defines terms such as QPS, fan-out and idempotent.

**Task:** design a service that limits how many requests each client can
make, across many API servers, and rejects the extras with a clear
error. Which counting algorithm to use (token bucket, sliding window and
so on) is covered in :doc:`rate_limiting_interactive`. This case is about
running the limiter **as a distributed service**.

**Analogy:** ticket booths selling the same limited tickets. If each
booth keeps its own tally, together they oversell. If every booth phones
head office for each sale, the count is exact but every sale waits.
Booths that report in every few sales are the compromise.

Play With It
------------

A fifth visualizer with the same six-tab shape. All numbers are
illustrative assumptions.

.. raw:: html

   <iframe id="sdViz5" src="_static/system_design_ratelimiter_visualizer.html"
           title="Rate limiter service visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz5');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz5' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_ratelimiter_visualizer.html>`__.

Tab 1: Size It
--------------

Every request needs one check, so the check rate equals the request
rate. The counters themselves are small: even ten million clients with a
few rules each fit in a few gigabytes. So storage is not the problem. The
problem is the **delay and dependency** a check adds to every request.

Tab 2: Where Counters Live
--------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 24 28 24 24

   * - Design
     - Accuracy
     - Cost per request
     - Weak spot
   * - Local counts on each server
     - Up to N times the limit across N servers
     - None
     - Limit is loose
   * - One shared store
     - Exact
     - A network call each time
     - Store is in everyone's path
   * - Local counts, synced every few requests
     - Slight overshoot, bounded by the sync interval
     - Small
     - You must pick the interval

Send a burst of 20 in each mode and watch the "allowed beyond the limit"
number. Then change the sync interval in hybrid mode.

Tab 3: The Race
---------------

Two servers read the same count (9), both see "under the limit of 10",
and both allow a request. The real total is 11 but the store says 10: an
update was lost. The fix is to make check-and-update **one indivisible
step**: an atomic increment (or a small script run inside the store), so
the second server sees the real total and is denied.

Tab 4: When the Limiter Fails
-----------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 22 39 39

   * - If the store is down
     - Good
     - Bad
   * - Fail open (allow all)
     - API stays up
     - An abuser can overload the backend
   * - Fail closed (reject all)
     - Backend fully protected
     - A limiter outage becomes a full outage
   * - Local fallback
     - Clients keep working, abuser still limited roughly
     - Less accurate than the shared count

Degrade accuracy, not availability, is the usual best choice. Be stricter
for expensive or dangerous endpoints.

Tab 5: Architecture
-------------------

Click each box: clients, API gateway with limiter middleware, local
cache, rules service, counter store with shards and replicas, backends,
the 429 rejection response, and metrics. A **hot key** (one very busy
client) can overload a single shard: split its counter or count locally
and sync in batches.

Tab 6: Interview Drill
----------------------

Twelve flashcards, same as in the other cases.

What This Case Simplifies
---------------------------

* Rate limiter: the 10-request limit, 4 servers, 1 ms store calls, and
  the backend capacity of 40 per second are assumptions. Real limiters
  use windows or buckets (see the rate limiting page), not a single
  counter reset.
* The race in tab 3 is shown as a fixed order of steps. Real races depend
  on timing and are harder to reproduce.

Remember
------------

* **Rate limiter:** the check is on every request, so latency and
  dependency matter more than storage.
* **Rate limiter:** per-server counts are loose, a central count is exact
  but slow, and syncing in batches is the compromise.
* **Rate limiter:** make check-and-update one atomic step.
* **Rate limiter:** if the store fails, degrade accuracy (local limits)
  rather than availability.

Where Next
------------

:doc:`system_design` for the method and the toolkit. Previous: :doc:`system_design_robot_fleet`. Next: :doc:`system_design_file_sync`.
