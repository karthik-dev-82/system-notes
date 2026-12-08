Message Brokers: Play With It
=====================================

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

A **message broker** is a middleman that takes messages from senders and
hands them to receivers, so senders never need to know who the receivers
are. The analogy: a **post office**. You drop a letter in the box; you
do not need the recipient's address book, their schedule, or a map. The
post office owns delivery.

This page runs the idea through two fictional systems: a greenhouse
(broadcast a temperature to many listeners) and an inspection line
(hand each job to exactly one worker). All names and numbers are
invented.

.. list-table:: Terms used here
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Producer**
     - Sends messages
     - The person posting a letter
   * - **Consumer**
     - Receives messages
     - The person who gets it in their mailbox
   * - **Fan-out**
     - One message, a copy to each interested consumer
     - A teacher announcing news to the whole class
   * - **MQTT**
     - A lightweight publish/subscribe protocol
     - A noticeboard with simple rules: post on a topic, subscribers read it
   * - **EMQX**
     - A broker product that speaks MQTT. Its site describes it as "The Unified MQTT Platform for AI and IoT Data Streaming". I do not know what the name EMQX stands for
     - The noticeboard's caretaker who runs the board for everyone
   * - **ZeroMQ**
     - A messaging *library*, not a ready-made broker
     - A box of parts for building your own post office
   * - **QoS**
     - Quality of Service, MQTT's delivery-promise level
     - Choosing ordinary post, tracked post or signed-for

Play With It
------------------

Seven tabs. Tab 1 shows the core idea. Tab 2 shrinks a queue down to one
program, and tab 3 lets you drive one by hand. Tabs 4 and 6 run the two
stories, and tab 5 covers delivery levels and access rules. Tab 7 helps
you decide whether you need a broker at all. Use the speed
control and Pause to read each message.

.. raw:: html

   <iframe id="brokerViz" src="_static/broker_architecture_visualizer.html"
           title="Message broker architecture visualizer"
           style="width:100%; height:1900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('brokerViz');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html>`__.

The Core Idea
-------------------

Without a broker, a producer has to ask: *which applications need this,
where are they, and how do I deliver to each?* With one, it just hands
the message over and consumers say what they want.

A broker takes over some chores from the business applications:

* Keeping track of who is interested (subscriptions).
* Routing a message to the right consumers.
* Fan-out (copy to everyone) or work distribution (one worker per job),
  depending on the pattern.
* Shared policies, such as access control and connection rules, where
  the product supports them.
* Buffering, where supported and configured.

**What a broker is not:** a database, a business-logic engine, or proof
that the receiver *did* anything with the message. What it guarantees
depends on the product and its settings.

Fan-out and work distribution are different meanings, not two uses of
the same arrow. Radio versus a taxi dispatcher: a radio broadcast
reaches every tuned-in listener; a dispatcher gives each fare to one
driver.

A Queue Inside One Program
-------------------------------

A broker does not have to be a separate server. Threads in one program
can pass messages through a **queue** for the same reasons: the sender
does not call the receiver directly, and neither needs to know what the
other is doing. The analogy: an office in-tray. Colleagues drop in
notes; one person works through them in order.

A common shape is an **event loop**: many threads *put* messages, one
thread *gets* and handles them. Timers fit the same model: a timer
thread does not run your code, it drops a "timer fired" message in the
tray.

This is the work-distribution pattern in miniature, without a network.
There are no topics and no fan-out here: each message is handled once,
by the one thread that gets it.

Things to try in tab 2:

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

Play With a Queue
----------------------

Tab 3 hands you the controls. You press *Put*, and two readers press
*get()*. Nothing is automatic, so you can see exactly what each call
does. The analogy: a **sandwich shop counter**. Orders go on a rail in
the order they arrive; two cooks take the oldest ticket.

Things to try in tab 3:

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

Story 1: The Greenhouse (EMQX)
-----------------------------------

40 growing zones, each with a device reporting temperature and humidity
every five seconds. Three consumers want the data: a grower dashboard,
an alert service, and a historian that stores readings. Later, an
energy-analysis service joins.

**Without a broker**, every device needs every consumer's address,
credentials and retry rules. Add the energy service and you touch every
device. That is up to 40 × 3 = 120 producer-to-consumer relationships
(a count of logical links, not necessarily TCP connections).

**With EMQX**, devices publish once; consumers subscribe by topic.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 30 70

   * - Item
     - Fictional value
   * - Topic published
     - ``greenhouse/site-a/zone-07/telemetry``
   * - Payload
     - ``schema_version, device_id, sequence, observed_at, temperature_c, humidity_pct``
   * - Dashboard subscribes to
     - ``greenhouse/site-a/+/telemetry``
   * - Historian subscribes to
     - ``greenhouse/+/+/telemetry``

``+`` matches exactly one topic level. ``sequence`` and ``observed_at``
are the *application's* fields, used to spot duplicates, gaps and old
data. The broker gives them no meaning.

Things to try in tab 4:

#. Add the energy-analysis subscriber and watch "devices reconfigured"
   stay at 0.
#. Open a new dashboard with retain on, then off. The retained
   message is a **noticeboard** holding the last note on each topic: a
   newcomer reads it instantly instead of waiting for the next reading.
   It is one latest value per topic, not a history.
#. Tick "acknowledgement gets lost". QoS 1 means "at least once", like
   **registered mail**: if the receipt is lost, the sender mails it
   again and you may get two slips. Untick "de-duplicates" to see the
   historian store the same reading twice.
#. Turn on the heat wave. The "sustained high temperature" rule lives
   in the alert service, not in MQTT.
#. **Historian goes offline.** With a persistent session, the broker
   holds its messages and delivers them on reconnect, but only up to
   the queue limit. Set the limit to 3, stay offline a while, and
   reconnect: the overflow is gone. Untick the persistent session and
   everything sent while it was away is gone. The historian's
   ``gaps`` counter shows how it noticed: the *sequence* field, not the
   broker, reveals what was missed.
#. **Kill the broker.** With "stores to disk" off, retained values and
   queued messages vanish. Devices that cannot reach it lose their
   readings, unless you tick "buffer while the broker is down": then
   they resend on restart. A broker outage is a loss of the shared
   middleman, and the design decides what survives.

**Design decisions in this story:**

* QoS 1 for telemetry; the historian de-duplicates by device and
  sequence. A QoS 1 acknowledgement is not proof that a database write or
  alert action happened.
* A historian that must survive short disconnects needs a persistent
  session and a *bounded* offline queue. Check session expiry, queue
  limits and what happens on broker restart. If long outages must lose
  nothing, store readings on the device too; do not count on an
  unbounded broker queue.
* Ventilation control stays on the zone controller, so a broker or
  network outage does not stop essential local control.
* TLS, plus topic access rules: a device may publish its own telemetry
  only; a browser may read authorized zones but cannot pose as a sensor.

Delivery Levels, Shared Subscriptions and Access
-----------------------------------------------------

Tab 5 isolates three rules that sit on top of basic publish and subscribe.

**Delivery level (QoS).** Think of three ways to send a parcel. QoS 0
is a postcard: dropped in the box, no receipt, if it is lost it is
lost. QoS 1 is registered mail: you keep resending until you get a
receipt, so the recipient can get it twice. QoS 2 adds a second
handshake so a repeat is recognised and suppressed. Higher levels cost
more messages and time. The animation applies the level to the last hop
only; in real MQTT a message's effective level is the lower of the
publisher's and the subscriber's.

**Shared subscriptions.** Normally two subscribers each get a copy. A
shared group (written ``$share/<group>/<topic filter>`` in MQTT 5) makes
them split the stream, so each message goes to one member. That is a
cheap way to spread load across, say, two historians. It is the
work-distribution idea again, but without leases or results.

**Access control.** The broker can refuse a publish. A device may
write only its own topic; a browser may read but not write. Without
this, anyone who can connect could pose as a sensor.

Things to try in tab 5:

#. Tick "Network drops a delivery or its ack" and compare the three
   levels. QoS 0 loses messages, QoS 1 duplicates them, QoS 2 suppresses
   the repeat.
#. Switch the subscribers to "share one stream" and publish four times.
   Each gets two.
#. Press the two red buttons and watch the broker refuse them.

Story 2: Image Jobs (ZeroMQ)
---------------------------------

Six inspection stations send images for analysis by a pool of GPU
workers. Each job goes to **one** worker. Workers come and go. The
result is a quality report, not a hard-real-time safety loop.

**Without a broker**, each station must track which workers are alive
and busy, and where to retry. Two stations can pick the same
"idle" worker. The analogy: every shopper choosing a checkout by
squinting at the queues, versus one person at the door pointing each
shopper to a free cashier.

**ZeroMQ is not a packaged equivalent of EMQX.** It is a library that
also supports brokerless designs. Here we deliberately build a small
broker process from ROUTER and DEALER sockets: you write the ready-worker
queue and the routing. Workers send ``READY`` when they can take work.
Being *connected* does not prove a worker is healthy or free.

Jobs carry an image *reference* and checksum (the image sits in a shared
store), plus ``job_id``, ``model_version`` and a deadline. Results can
come back out of order, so stations match them by ``job_id``.

Things to try in tab 6:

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

Side by Side
------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 22 39 39

   * - Question
     - Greenhouse (EMQX)
     - Image jobs (ZeroMQ)
   * - Producer intention
     - Announce a measurement
     - Request a computation
   * - Distribution
     - Every matching ordinary subscriber gets a copy
     - One ready worker per job
   * - Routing key
     - Topic and subscription filter
     - Client and worker identity plus job protocol
   * - Consumer changes
     - Add a subscription
     - Register another worker
   * - Business logic
     - Alerting and storage stay in consumers
     - Analysis in workers; allocation is broker logic
   * - Reliability
     - MQTT features plus application de-duplication and storage
     - Your own leases, retries and correlation; no automatic durability
   * - Still coupled on
     - Topic names, schema, meaning
     - Job and result schema, protocol, meaning

MQTT also has *shared subscriptions*, which spread publications among a
group of subscribers. They are not used in the greenhouse fan-out, and on
their own they are not the lease-and-result protocol from story 2.

What a Broker Gives You, and Costs You
-------------------------------------------

**Benefits:** producers need one endpoint, not every consumer's; fan-out
or work allocation has one owner; apps restart independently; policy
(authentication, quotas, monitoring) can be applied in one place; a
diagnostic consumer can listen in without touching the producer. The
core benefit is *fewer parties needing to know about each other*. It
does not make communication faster or perfectly reliable.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 28 72

   * - Cost
     - Why it matters
   * - Extra network hop
     - Adds latency and jitter; payloads pass through a middleman
   * - Shared failure domain
     - One failed broker can affect many apps; redundancy must be built and tested
   * - Capacity bottleneck
     - Fan-out, queues, TLS and large payloads use CPU, memory, storage and bandwidth
   * - Operational burden
     - Deployment, upgrades, certificates, monitoring, recovery need an owner
   * - Hidden queue delays
     - A connected consumer can receive old data; keep timestamps and deadlines
   * - Delivery ambiguity
     - A transport acknowledgement is not business completion
   * - Contract coupling
     - Schema changes still need versioning
   * - Security concentration
     - A bad access rule can expose or disrupt many streams
   * - Debugging complexity
     - Path is producer, broker, consumer; needs correlation and observability

A broker *cluster* can reduce some outage risk. It does not automatically
give zero downtime, unlimited capacity or identical delivery guarantees
during failures.

Is Not Using a Broker a Disadvantage?
------------------------------------------

Only when the chores a broker would centralize are large. Direct
communication has real advantages: fewer parts, no middleman in the data
path, possibly lower latency, and simple request and reply for a few
stable peers. One instrument sending to one analysis process on the same
computer rarely needs a broker; a local socket is simpler.

**Brokerless is not do-it-yourself.** ROS 2's usual DDS-based
communication has no central broker, yet its middleware still handles
discovery, subscriptions and delivery. The ROS 1 master mostly handles
registration and discovery; it does not relay ordinary topic data
between nodes. See :doc:`ros1_vs_ros2_interactive`.

Seven Questions Before Choosing
------------------------------------

#. What is the message: a state, an event, a job, a command?
#. Who should receive it: every interested consumer, one worker, one
   named service?
#. What can change independently: producer locations, consumer count,
   worker capacity?
#. What happens during a disconnection: drop, keep the latest, queue,
   replay from durable storage?
#. What does success mean: received by the broker, delivered, or the
   business action completed?
#. What are the limits: maximum age, latency, throughput, queue size?
#. Who operates it: access control, upgrades, monitoring, recovery?

Choose the distribution and failure semantics first, then the
technology. Tab 7 of the visualizer walks through this.

What the Animation Simplifies
----------------------------------

* Real MQTT brokers have many more settings than the few shown (session
  expiry, queue limits, QoS 2, MQTT 5 features).
* The in-process tab has one reader and fixed policies. Real queues
  offer more options (several readers, priorities, timed waits), and the
  "stop a timer" behaviour depends on the library.
* In the greenhouse, only the historian can go offline, and the offline
  queue holds whole messages in one simple list. Real brokers have
  session expiry, per-client limits and storage rules.
* Message delivery is drawn as one clean hop; real networks drop, delay
  and reorder.
* The ZeroMQ story's heartbeats and BUSY replies are simple versions.
  Real designs tune the intervals, add jitter and handle a worker that
  heartbeats while its job is stuck. Socket high-water marks (the
  library's own buffer limits) are not drawn.
* QoS here covers one hop, and QoS 2 is shown as "duplicate suppressed"
  without its full four-step handshake. Shared subscriptions are
  round-robin; real brokers offer other strategies.
* The queue workbench has two readers and no priorities.
* The numbers (5-second readings, 7-second leases, six stations) are
  made up for the story.

Remember
------------

#. A broker gives message distribution a clear owner, so applications
   do not need to know about each other.
#. Fan-out (copy to all) and work distribution (one worker) are
   different semantics. Pick the semantics before the product.
#. The broker receiving a message does not mean the work was done.
#. You trade scattered communication code for shared infrastructure
   that someone must run.
#. In the greenhouse the key boundary is producing measurements versus
   consuming them. In the inspection line it is submitting jobs versus
   allocating workers.

See Also
--------------

:doc:`delivery_semantics_interactive` for at-least-once delivery and
idempotency. :doc:`resilience_patterns_interactive` for retries and
timeouts. :doc:`ros1_vs_ros2_interactive` for a central discovery
service versus a peer-to-peer one.
