A Queue Inside One Program
==========================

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
