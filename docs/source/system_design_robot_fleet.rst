System Design Case 4: Robot Fleet Telemetry
===========================================

This is one of the worked cases from :doc:`system_design`. That page explains the five-step method and the toolkit, and defines terms such as QPS, fan-out and idempotent.

**Task:** design the backend that collects sensor readings, status and
faults from a fleet of robots, shows live fleet status, raises alerts,
and keeps history for analysis.

The new ideas: **flaky connectivity** (the robot's link drops), **late
data** (readings arrive long after they happened) and **cost control**
(you cannot afford to store everything at full resolution).

**Analogy:** a field worker with a notebook and a radio that sometimes
loses signal. They keep writing in the notebook, and when the radio works
again they read everything out, in order, saying when each thing happened.

Play With It
------------

A fourth visualizer with the same six-tab shape. The signal, outage
lengths and fleet numbers are invented for teaching.

.. raw:: html

   <iframe id="sdViz4" src="_static/system_design_fleet_visualizer.html"
           title="Robot fleet telemetry visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz4');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz4' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_fleet_visualizer.html>`__.

Tab 1: Size It
--------------

Move the sliders for fleet size, readings per second and reading size.
The raw stream is large, so decide at the edge what is worth sending: if
robots send one reading in ten, storage drops tenfold. Then look at the
**reconnect storm**: after an outage every robot uploads its backlog at
once. If ingest is sized close to the average load there is almost no
spare capacity to catch up, so draining takes very long. Size for the
storm, not just the average.

Tab 2: Robot to Cloud
---------------------

Drop the link, report some positions and a fault, then restore it. The
**edge agent** on the robot buffers while the link is down and flushes
when it returns. Each reading keeps the time it happened, so the cloud
store orders them correctly even though they arrived late. The buffer is
bounded: when it overflows, routine positions are dropped before faults.

Tab 3: Downsampling
-------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 35 40

   * - Summary stored
     - Keeps
     - Loses
   * - Average
     - The trend
     - Short spikes, such as a two-second overheating event
   * - Maximum
     - The worst value in each bucket
     - The low points
   * - Min, max and average
     - The trend and both extremes
     - The detail between (costs three values per bucket)

Averaging is fine for trend charts and dangerous for alarms. Keep
extremes in rollups, and run alerts on raw or maximum data.

Tab 4: Late Data
----------------

After an outage the buffered readings arrive in a burst. Grouped by
**arrival time** the robot looks frozen, then wild. Grouped by **event
time** every window has the right count, but a window must decide how
long to wait for stragglers. That wait is the **allowed lateness**: more
lateness captures more late data, but delays each result.

Tab 5: Architecture
-------------------

Click each box: robot, edge agent, ingest gateway, message log, stream
processor, time-series store, object storage for raw logs, alerting,
dashboard and the device registry. Bulk raw logs take a separate, slower
path (for example uploaded when the robot is docked on good wifi).

Tab 6: Interview Drill
----------------------

Twelve flashcards, same as in the other cases.

What This Case Simplifies
---------------------------

* Fleet telemetry: fleet size, reading rates and sizes, the 8-slot
  buffer, the invented temperature signal and the outage lengths are
  assumptions. Real robots mix many sensors with different rates.
* The edge buffer in tab 2 is tiny so overflow is easy to see; real
  buffers use disk and hold far more.
* The stream-processing window logic in tab 4 is a simplified model of
  event-time windows with allowed lateness.

Remember
------------

* **Fleet:** filter and downsample at the edge; buffer when the link drops.
* **Fleet:** timestamp on the robot; group by event time, and choose an
  allowed lateness knowingly.
* **Fleet:** keep extremes in rollups; averages hide faults.
* **Fleet:** size ingest for the reconnect storm, not the average.

Where Next
------------

:doc:`system_design` for the method and the toolkit. Previous: :doc:`system_design_notifications`. Next: :doc:`system_design_rate_limiter`.
