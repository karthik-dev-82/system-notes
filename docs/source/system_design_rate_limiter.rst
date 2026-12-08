System Design Case 5: Rate Limiter Service
==========================================

.. raw:: html

   <style>
     div.document {
       background: #eef1ee;
       color: #1c231d;
       font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
       line-height: 1.68;
       font-size: 17px;
       border: 1px solid #cdd6cc;
       border-radius: 4px;
       padding: 40px 48px 48px;
       margin: 12px 0 24px;
     }
     div.document h1 {
       font-family: inherit;
       font-weight: 400;
       font-size: 2.4rem;
       line-height: 1.12;
       color: #1c231d;
       border-bottom: 1px solid #cdd6cc;
       padding-bottom: 18px;
       margin: 0 0 30px;
     }
     div.document h2 {
       font-family: inherit;
       font-weight: 400;
       font-style: italic;
       font-size: 1.5rem;
       color: #1c231d;
       margin: 44px 0 10px;
       padding-top: 26px;
       border-top: 1px solid #cdd6cc;
     }
     div.document h2:first-of-type { border-top: none; padding-top: 0; margin-top: 30px; }
     div.document h3 {
       font-family: inherit;
       font-weight: 700;
       font-style: normal;
       font-size: 1.14rem;
       color: #7a2f3d;
       margin: 26px 0 8px;
     }
     div.document .headerlink {
       color: #5c675d;
       opacity: 0.5;
       text-decoration: none;
       font-size: 0.7em;
       margin-left: 8px;
     }
     div.document .headerlink:hover { opacity: 1; }
     div.document p { margin: 0 0 17px; }
     div.document strong { color: #1c231d; font-weight: 700; }
     div.document a { color: #7a2f3d; text-decoration: underline; text-decoration-color: #7a2f3d55; text-underline-offset: 2px; }
     div.document a:hover { text-decoration-color: #7a2f3d; }
     div.document ul, div.document ol { margin: 0 0 17px; padding-left: 26px; }
     div.document li { margin-bottom: 7px; }
     div.document hr { border: none; border-top: 1px solid #cdd6cc; margin: 40px 0; }

     div.document code.docutils.literal {
       font-family: ui-monospace, "SF Mono", Menlo, monospace;
       font-size: 0.86em;
       background: #f2f0ea;
       border: 1px solid #d8d4c8;
       color: #4a2f14;
       padding: 1px 5px;
       border-radius: 2px;
     }

     div.document div.highlight {
       background: #f2f0ea;
       border: 1px solid #d8d4c8;
       border-left: 3px solid #7a2f3d;
       border-radius: 0;
       padding: 14px 18px;
       margin: 4px 0 22px;
       overflow-x: auto;
     }
     div.document div.highlight pre {
       background: transparent;
       color: #2a2a24;
       font-family: ui-monospace, "SF Mono", Menlo, monospace;
       font-size: 0.86rem;
       line-height: 1.6;
       margin: 0;
     }
     div.document .highlight .c1 { color: #7a7266; font-style: italic; }
     div.document .highlight .k, div.document .highlight .kn, div.document .highlight .nb { color: #3d5c3d; font-weight: 600; }
     div.document .highlight .s1, div.document .highlight .s2 { color: #7a2f3d; }
     div.document .highlight .gp, div.document .highlight .gh { color: #7a2f3d; font-weight: 700; }
     div.document .highlight .nv, div.document .highlight .ss,
     div.document .highlight .vc, div.document .highlight .vg,
     div.document .highlight .vi, div.document .highlight .vm { color: #4a4470; }
     div.document .highlight .o, div.document .highlight .go { color: #6a6a5e; }

     div.document table.docutils {
       width: 100%;
       border-collapse: collapse;
       background: #ffffff;
       border: 1px solid #cdd6cc;
       margin: 6px 0 24px;
       font-size: 0.92rem;
       font-family: -apple-system, "Segoe UI", sans-serif;
     }
     div.document table.docutils th.head {
       text-align: left;
       padding: 9px 14px;
       font-size: 0.72rem;
       letter-spacing: 0.06em;
       text-transform: uppercase;
       color: #7a2f3d;
       border-bottom: 2px solid #7a2f3d;
       font-weight: 700;
     }
     div.document table.docutils td {
       padding: 9px 14px;
       border-bottom: 1px solid #cdd6cc;
       vertical-align: top;
     }
     div.document table.docutils tr.row-even { background: #f7f6f2; }
     div.document table.docutils tr.row-odd { background: transparent; }
     div.document table.docutils tr:last-child td { border-bottom: none; }

     div.document p.plantuml { text-align: center; margin: 30px 0; }
     div.document p.plantuml img {
       max-width: 100%;
       height: auto;
       background: #ffffff;
       border: 1px solid #cdd6cc;
       padding: 20px;
     }

     div.document div.admonition {
       background: #f7f6f2;
       border: 1px solid #cdd6cc;
       border-left: 4px solid #a67c1f;
       border-radius: 4px;
       padding: 14px 18px;
       margin: 4px 0 22px;
     }
     div.document div.admonition p.admonition-title {
       font-weight: 700;
       color: #a67c1f;
       margin: 0 0 8px;
       font-size: 0.72rem;
       letter-spacing: 0.06em;
       text-transform: uppercase;
     }
     div.document div.admonition p:last-child { margin-bottom: 0; }
     div.document div.admonition.warning,
     div.document div.admonition.attention,
     div.document div.admonition.caution { border-left-color: #b0432a; }
     div.document div.admonition.warning p.admonition-title,
     div.document div.admonition.attention p.admonition-title,
     div.document div.admonition.caution p.admonition-title { color: #b0432a; }
     div.document div.admonition.tip,
     div.document div.admonition.hint,
     div.document div.admonition.important { border-left-color: #3d5c3d; }
     div.document div.admonition.tip p.admonition-title,
     div.document div.admonition.hint p.admonition-title,
     div.document div.admonition.important p.admonition-title { color: #3d5c3d; }
   </style>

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
