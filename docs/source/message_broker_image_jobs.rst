Image Jobs (ZeroMQ)
===================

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
