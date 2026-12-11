Image Jobs (ZeroMQ): Play With It
=================================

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
   </style>

Six inspection stations send images for analysis by a pool of GPU
workers. Each job goes to **one** worker. Workers come and go. The
result is a quality report, not a hard-real-time safety loop.

Play With It
--------------

.. raw:: html

   <iframe id="jBroker" src="_static/broker_architecture_visualizer.html#tab=3&solo=1"
           title="Inspection stations, a broker process and GPU workers"
           style="width:100%; height:1700px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('jBroker');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=3>`__.

**Without a broker**, each station must track which workers are alive
and busy, and where to retry. Two stations can pick the same
"idle" worker. The analogy: every shopper choosing a checkout by
squinting at the queues, versus one person at the door pointing each
shopper to a free cashier.

**ZeroMQ is not a packaged equivalent of an MQTT broker.** It is a library that
also supports brokerless designs. Here we deliberately build a small
broker process from ROUTER and DEALER sockets: you write the ready-worker
queue and the routing. Workers send ``READY`` when they can take work.
Being *connected* does not prove a worker is healthy or free.

Jobs carry an image *reference* and checksum (the image sits in a shared
store), plus ``job_id``, ``model_version`` and a deadline. Results can
come back out of order, so stations match them by ``job_id``.

Things to try:

#. Watch two jobs finish out of order.
#. **Kill** a worker while it is idle. It already said ``READY``, so the
   broker sends it a job and gets silence. The **lease** is a library
   loan with a due date: when it expires, the job goes back in the queue
   and another worker gets it (try 2).
#. Make a worker **slow**, not dead. Its lease expires, another worker
   redoes the job, then the slow one finally answers. The station keeps
   the first result and discards the duplicate. A timeout does not prove
   the first worker stopped.
#. Tick **Workers send heartbeats**, then kill a worker. A heartbeat is
   a small "still alive" message. Silence for about 3 seconds marks the
   worker dead and re-queues its job, much sooner than waiting out the
   lease. Now make a worker *slow*: its heartbeats keep arriving, so its
   lease is extended and nobody repeats its job. Heartbeats tell dead
   from slow.
#. Set the **pending-job limit** to 2 and let the stations run. When the
   broker is full it answers BUSY, and the station keeps the job, waits,
   retries and slows its own capture. The limit pushes the problem back
   to the senders instead of letting a queue grow without bound.
#. **Restart the broker.** Its queues vanish. Stations resubmit
   unfinished jobs and workers re-register. Nothing in ZeroMQ saved them
   for you.

**Rules this design relies on:**

* Stations keep jobs until they get a valid result.
* The broker tracks assignments and leases (the animation uses leases
  only; a real one would add heartbeats too).
* Duplicate processing is allowed, so it only suits repeatable
  computation. Payments and actuator commands are not repeatable.
* Queue and socket limits are bounded. The broker tells stations when it
  is full, and stations slow down or spool rather than assume infinite
  buffering.
* If accepted jobs must survive a broker failure, or you need audit and
  replay, use a durable task broker such as RabbitMQ with persistence
  and acknowledgements, or a carefully designed ledger. That is a
  different design, not a hidden ZeroMQ feature.

What This Demo Simplifies
---------------------------

* Heartbeats and BUSY replies are simple versions. Real designs tune intervals, add jitter and handle a worker that heartbeats while its job is stuck.
* Socket high-water marks (the library's own buffer limits) are not drawn.
* The numbers (7-second leases, two stations, three workers) are made up for the story.

Where Next
----------------

:doc:`message_broker_interactive` for the overview and the full list of parts. Previous: :doc:`message_broker_delivery_access`.
