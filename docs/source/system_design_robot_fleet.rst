System Design Case 4: Robot Fleet Telemetry
===========================================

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
