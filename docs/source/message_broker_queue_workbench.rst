Play With a Queue
==============================

This page hands you the controls. You press *Put*, and two readers press
*get()*. Nothing is automatic, so you can see exactly what each call
does. The analogy: a **sandwich shop counter**. Orders go on a rail in
the order they arrive; two cooks take the oldest ticket.

Play With It
--------------

.. raw:: html

   <iframe id="qBench" src="_static/broker_architecture_visualizer.html#tab=6&solo=1"
           title="A queue you drive by hand"
           style="width:100%; height:1150px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('qBench');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=6>`__.

Things to try:

#. Set the wait to **0 s** and press ``get()`` on the empty queue. You
   get ``NONE`` at once. A zero timeout never waits.
#. Set the wait to **forever**, block both readers, then put one
   message. **Exactly one** reader wakes. A message is handled once,
   which is what separates a queue from fan-out.
#. Put several messages, then ``get()`` them. They leave in the order
   they arrived.
#. Fill the queue. With "put is rejected" you get an error back. With
   "put blocks" the producer freezes until a reader makes room.
#. Block a reader, then **close** the queue. The reader wakes with
   ``ABORTED`` instead of waiting forever. ``NONE`` means "nothing yet";
   ``ABORTED`` means "this queue is finished, stop".

What This Demo Simplifies
---------------------------

* Two readers, one producer and no priorities. Real queues can have many of each.
* Timeouts are fixed at 0 s, 3 s or forever so the countdown is easy to watch.

Where Next
----------------

:doc:`message_broker_interactive` for the overview and the full list of parts. Previous: :doc:`message_broker_queue_inprocess`. Next: :doc:`message_broker_greenhouse`.
