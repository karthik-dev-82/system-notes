Message Brokers: Play With It
==============================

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
   * - **MQTT broker**
     - A server that receives MQTT messages and hands them to subscribers. Products include Mosquitto and EMQX; the ideas on these pages are the same for any of them
     - The noticeboard's caretaker who runs the board for everyone
   * - **ZeroMQ**
     - A messaging *library*, not a ready-made broker
     - A box of parts for building your own post office
   * - **QoS**
     - Quality of Service, MQTT's delivery-promise level
     - Choosing ordinary post, tracked post or signed-for

Start Here: Why a Broker?
---------------------------

.. raw:: html

   <iframe id="bkWhy" src="_static/broker_architecture_visualizer.html#tab=1&solo=1"
           title="Direct wiring versus a broker"
           style="width:100%; height:620px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('bkWhy');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=1>`__.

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

The Parts
------------

Each part has its own page with its own demo and short notes.

* :doc:`message_broker_queue_inprocess`: a queue inside one program, and
  what to do when it fills.
* :doc:`message_broker_queue_workbench`: drive a queue by hand and see
  timeouts, order and shutdown.
* :doc:`message_broker_greenhouse`: one reading, many listeners (an MQTT
  broker), including what survives an outage.
* :doc:`message_broker_delivery_access`: delivery levels, shared
  subscriptions and who may publish.
* :doc:`message_broker_image_jobs`: each job to exactly one worker
  (ZeroMQ), with leases, heartbeats and back-pressure.

.. toctree::
   :maxdepth: 1
   :hidden:

   message_broker_queue_inprocess
   message_broker_queue_workbench
   message_broker_greenhouse
   message_broker_delivery_access
   message_broker_image_jobs

The original single-page version of all seven demos is still available:
`open the full visualizer <_static/broker_architecture_visualizer.html>`__.

Side by Side
--------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 22 39 39

   * - Question
     - Greenhouse (MQTT broker)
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
----------------------------------------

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
---------------------------------------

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
---------------------------------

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
technology. The demo below walks through this.

.. raw:: html

   <iframe id="bkDecide" src="_static/broker_architecture_visualizer.html#tab=4&solo=1"
           title="Broker decision helper"
           style="width:100%; height:700px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('bkDecide');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=4>`__.

What the Demos Simplify
-------------------------

* Message delivery is drawn as one clean hop; real networks drop, delay and reorder.
* The numbers (5-second readings, 7-second leases, six stations) are made up for the stories.
* Each part's page lists what that demo leaves out.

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
------------

:doc:`delivery_semantics_interactive` for at-least-once delivery and
idempotency. :doc:`resilience_patterns_interactive` for retries and
timeouts. :doc:`ros1_vs_ros2_interactive` for a central discovery
service versus a peer-to-peer one.
