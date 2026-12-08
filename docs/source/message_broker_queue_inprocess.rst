A Queue Inside One Program: Play With It
========================================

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

A broker does not have to be a separate server. Threads in one program
can pass messages through a **queue** for the same reasons: the sender
does not call the receiver directly, and neither needs to know what the
other is doing. The analogy: an office in-tray. Colleagues drop in
notes; one person works through them in order.

Play With It
--------------

.. raw:: html

   <iframe id="qInproc" src="_static/broker_architecture_visualizer.html#tab=5&solo=1"
           title="Threads posting to a bounded queue read by one event-loop thread"
           style="width:100%; height:1250px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('qInproc');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=5>`__.

A common shape is an **event loop**: many threads *put* messages, one
thread *gets* and handles them. Timers fit the same model: a timer
thread does not run your code, it drops a "timer fired" message in the
tray.

This is the work-distribution pattern in miniature, without a network.
There are no topics and no fan-out here: each message is handled once,
by the one thread that gets it.

Things to try:

#. Tick **Slow handler**. The tray fills. The queue has a fixed size
   (5), so a full tray forces a decision. Switch the policy between
   *reject* (the sender is told "full"), *block* (the sender waits for
   room) and *drop oldest* (new beats old). None is free: rejecting and
   dropping lose messages, blocking can freeze a producer.
#. Press **asks and waits for a reply**. This is registered mail: the
   sender leaves a private reply slot and waits at it. While it waits,
   the UI thread is stuck, which is why waiting on a busy loop from a
   user-interface thread is risky. Try it with the slow handler.
#. Start a timer, wait for it to fire while the handler is slow, then
   press **Stop**. The callback is already in the tray, so it still
   runs. Stopping a timer does not recall mail already sent. Handlers
   need to check "am I still wanted?".
#. **Close the queue.** Messages already queued are still handled, then
   ``get()`` returns ABORTED and the loop exits. The safe order is
   close, join the reading threads, then free the queue. Freeing it
   while a reader is still inside ``get()`` is a use-after-free.

**Why this belongs on a page about brokers.** An in-process queue gives
you the same benefits (decoupling and a clear owner for delivery) and
the same costs (a hidden delay, a limit to size, a shutdown order to
get right). It also shows the cheapest answer to "do I need a broker?":
sometimes a queue in the same program is enough.

What This Demo Simplifies
---------------------------

* One reader and fixed policies. Real queues offer more options (several readers, priorities, timed waits), and the "stop a timer" behaviour depends on the library.
* The numbers (a queue of 5, 3.5-second slow handler) are made up for the story.

Where Next
----------------

:doc:`message_broker_interactive` for the overview and the full list of parts. Next: :doc:`message_broker_queue_workbench`.
