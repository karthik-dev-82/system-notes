System Design: Method and Worked Cases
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

.. contents:: On this page
   :local:
   :depth: 1

The Big Idea
-----------------

A system design interview is not a quiz with one right answer. It is a
conversation that shows **how you think**: what you ask, what you
estimate, where you expect trouble, and what you give up to avoid it.

**Analogy:** designing a building. You ask who will live there and how
many before drawing any walls. You work out the plumbing load before
choosing pipe sizes. Only then do you draw rooms, and you can say why
each wall is where it is.

This page teaches the method once, gives you a toolkit, then applies it to
worked cases.
**Chat / messaging**, **news feed**, **notification service**,
**robot fleet telemetry**, **rate limiter service** and **file sync** are
the first six cases. More will be added to this same page.

.. list-table:: Terms used below
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **QPS**
     - Queries (requests) per second, the usual measure of load
     - Customers per minute at a shop till
   * - **WebSocket**
     - A connection that stays open so the server can send data to the client whenever it wants
     - A phone line left open, not a letter per question
   * - **Gateway**
     - A server whose job is to hold client connections
     - A reception desk that greets everyone
   * - **Fan-out**
     - One message turning into many deliveries
     - One announcement copied to every seat
   * - **Idempotent**
     - Doing it twice has the same effect as once
     - Pressing a lift button twice: the lift still comes once
   * - **Heartbeat**
     - A small periodic "I am still here" signal
     - A tick every few seconds saying you are alive

The Method in Five Steps
-----------------------------

1. **Requirements.** What must it do (functional)? How well (latency,
   availability, ordering)? What is out of scope?
2. **Estimates.** Users, requests per second, storage, connections.
   This tells you which resource will limit you first.
3. **API and data model.** The few operations and the main things you
   store.
4. **High-level design.** Boxes and arrows. Start simple, then add
   pieces only to fix a problem you can name.
5. **Bottlenecks and trade-offs.** What breaks at ten times the load?
   What did each choice cost?

Interviewers mostly judge steps 2 and 5. Skipping the estimate and
never naming a trade-off are the two most common weaknesses.

Play With It: The Toolkit
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Three tools that work for any case. Tab 1 walks through the five steps
for any of the worked cases below, so you can see the method applied
the same way each time. Tab 2 is a back-of-envelope calculator: choose a
starting point (or type your own numbers) and read off traffic,
bandwidth, storage and servers, with a strip of numbers worth knowing.
Tab 3 is a trade-off drill that mixes "why this over that" questions
from every case. All numbers are illustrative assumptions.

.. raw:: html

   <iframe id="sdVizT" src="_static/system_design_toolkit_visualizer.html"
           title="System design toolkit"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdVizT');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdVizT' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_toolkit_visualizer.html>`__.

Things to try in the toolkit:

* Walk through the method for two different cases and compare how
  step 2 (estimates) changes what step 4 (design) looks like.
* In the calculator, pick "Photo upload" and notice that storage and
  outgoing bandwidth, not request rate, dominate.
* Run the trade-off drill once, then repeat only the cards you marked
  for review.

Case 1: Chat / Messaging
-----------------------------

**Task:** design a messaging service like a phone chat app: one-to-one
and group chat, sent / delivered / read status, offline delivery, and
message history.

Play With It
~~~~~~~~~~~~~~~~~~

Six tabs, each explained in the sections right below it. Use the speed
control and Pause to read each step. Every number is an illustrative
assumption, not a measurement of any real product.

.. raw:: html

   <iframe id="sdViz" src="_static/system_design_visualizer.html"
           title="System design visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/system_design_visualizer.html>`__.

Tab 1: Size It
~~~~~~~~~~~~~~~~~~~

Move the sliders and the traffic, storage and connection numbers
change. With the default assumptions (100 million daily users, 40
messages each, 100 bytes) you get about 4 billion messages a day, around
46 thousand per second on average and about 139 thousand at the peak.
That is a lot, but a partitioned store can absorb it.

The surprise is **connections**. If 10% of users are connected at once,
that is 10 million open connections, and a server can only hold so many
(the page assumes 100,000 each). The system is shaped by holding
connections, not by raw request rate.

Things to try in tab 1:

* Double the users and see which numbers double and which do not.
* Lower "connected at once" to 2% and watch the server count drop.
* Raise the message size to 500 bytes and see storage, not traffic,
  jump.

Tab 2: Message Flow
~~~~~~~~~~~~~~~~~~~~~~~~

Follow one message. Alice's phone holds a connection to a gateway. The
message goes to the message store, **and is saved before delivery is
tried**. Alice gets one tick. The store looks up which gateway holds
Bob's connection, pushes the message, and Bob's phone acknowledges: two
ticks, and blue once he reads it.

If Bob is offline the message waits in his inbox and a push
notification goes out. When he reconnects the inbox drains, oldest
first.

**Analogy:** a post office. The clerk stamps and files your letter
(saved) before the courier tries to deliver it. If the courier is sick,
the filed copy still exists.

Things to try in tab 2:

* Send with Bob online, then press "Bob reads the chat".
* Take Bob offline, send two messages, then bring him back.

Tab 3: Reliability
~~~~~~~~~~~~~~~~~~~~~~~

Networks lose acknowledgements and reorder packets. The simulation
resends M1 because its acknowledgement was lost, and M3 overtakes M2.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 30 35 35

   * - Problem
     - Fix
     - Cost
   * - Duplicates from retries
     - Unique ID per message, server drops IDs it has seen
     - Server remembers recent IDs
   * - Wrong order
     - Sequence number per chat, client displays in order
     - Client may wait for a missing message
   * - Lost messages
     - Retry until acknowledged, and save before delivering
     - More traffic when the network is bad

Retry-until-acknowledged (at least once) plus dedupe gives **effectively
once**. See :doc:`delivery_semantics_interactive` for the general idea.
Global ordering across all chats is not needed and is very expensive;
order within one chat is enough.

Things to try in tab 3: run with no boxes ticked, then dedupe only,
then sequence only, then both.

Tab 4: Groups and Presence
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A group message is saved once and then written to each member's inbox.
That is **fan-out on write**: reading is cheap, but a group of N costs N
writes per message. It suits small groups. Huge channels usually switch
to **fan-out on read** (store once, members fetch), which is the same
trade-off as a news feed.

**Presence** ("online") comes from heartbeats. If a phone dies without
saying goodbye, the server only notices when the heartbeat stops for a
timeout. A short timeout notices crashes quickly but also marks a phone
in a tunnel as offline. A long one is steadier but slower to notice.

Things to try in tab 4:

* Raise the group size and watch inbox writes grow.
* Click a member dot, then watch it stay "online" until the timeout.
* Change the timeout and kill another member.

Tab 5: Architecture
~~~~~~~~~~~~~~~~~~~~~~~~

Click each box to see why it exists and what it costs: clients, load
balancer, gateways, message service, session map, message store, queue
and push notifier, and the media store with a CDN. Photos and videos
bypass the message path: the message carries only a link.

Tab 6: Interview Drill
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Twelve flashcards. Answer out loud, reveal, then mark "I knew it" or
"Review again". Restart drills only the cards you marked.

Case 2: News Feed
----------------------

**Task:** design the feed of a social app: people publish posts, follow
each other, and each user sees a feed of posts from the people they
follow, with scrolling for more.

The new idea compared with chat: the main question is **who does the
work, and when**. Do it when the post is published (push), or when the
feed is opened (pull)?

**Analogy:** a newspaper. Home delivery (push) does the work once per
paper, so every reader just opens the door. The kiosk (pull) costs
nothing to deliver, but every reader makes the trip.

Play With It
~~~~~~~~~~~~~~~~~~

A second visualizer with the same six-tab shape. Numbers are again
illustrative assumptions.

.. raw:: html

   <iframe id="sdViz2" src="_static/system_design_feed_visualizer.html"
           title="News feed visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz2');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz2' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_feed_visualizer.html>`__.

Tab 1: Size It
~~~~~~~~~~~~~~~~~~~

With the defaults, people open the feed ten times for each post they
write, so it is **read-heavy**. That argues for pre-building feeds. But
copying every post to every follower turns each post into hundreds of
writes, and a post from a 10-million-follower account into 10 million.
Cheap reads and cheap writes pull in opposite directions.

Tab 2: Push vs Pull
~~~~~~~~~~~~~~~~~~~~~~~~

Switch between the two strategies, publish, and open a feed. The counters
show the trade: push costs 1 + N writes per post and 1 read per open;
pull costs 1 write per post and one read per followed author per open.

Tab 3: The Celebrity Problem
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 25 25 30

   * - Strategy
     - Cost of one post
     - Cost of opening the feed
     - Weak spot
   * - Push
     - 1 + N writes
     - 1 read
     - A huge N takes minutes and clogs the queue
   * - Pull
     - 1 write
     - One read per followed account, plus a merge
     - Slow, repeated work for the common action
   * - Hybrid
     - Push for normal accounts, nothing for celebrities
     - 1 inbox read plus a few celebrity reads
     - More moving parts

Hybrid is the usual answer: a threshold decides which accounts are
pushed. Move the threshold in the tab to see where the behaviour flips.

Tab 4: Building a Page
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Part A: the inbox holds only post IDs. Opening the feed reads the inbox,
adds recent celebrity posts, merges and orders them, then fills in the
details in one batch lookup. Ordering can be by time or by a relevance
score.

Part B: scrolling. **Offset** pagination ("skip what I loaded") repeats
an item when a new post arrives at the top. A **cursor** ("older than the
last item I saw") does not. Try both with the "new post arrives" button.

Tab 5: Architecture
~~~~~~~~~~~~~~~~~~~~~~~~

Click each box: API gateway, feed service (read path), post service
(write path), queue and fan-out workers, inbox store, post store with a
cache, follow graph, and optional ranking. Publishing returns quickly
because fan-out happens afterwards through a queue.

Tab 6: Interview Drill
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Twelve flashcards, same as in the chat case.

Case 3: Notification Service
---------------------------------

**Task:** design a service that sends push, email and SMS notifications
triggered by events (a purchase, a login code) and by campaigns (a sale
announcement), respects user preferences, and tracks delivery.

The new idea: you depend on **outside providers you cannot control**.
They fail, throttle and hang. The system must stay correct anyway:
nothing important lost, nothing sent twice, urgent messages fast.

**Analogy:** a mail room. Each letter is checked against the
recipient's rules, put in the right outgoing tray, handed to a courier
you do not control, and the courier brings back a receipt.

Play With It
~~~~~~~~~~~~~~~~~~

A third visualizer with the same six-tab shape. Numbers are
illustrative assumptions.

.. raw:: html

   <iframe id="sdViz3" src="_static/system_design_notification_visualizer.html"
           title="Notification service visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz3');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz3' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_notification_visualizer.html>`__.

Tab 1: Size It
~~~~~~~~~~~~~~~~~~~

Everyday traffic is modest. The **campaign blast** is what sets the
design: tens of millions of messages against a provider that accepts a
fixed number per second can take many minutes. During that time an
urgent login code must not wait in line.

Tab 2: The Pipeline
~~~~~~~~~~~~~~~~~~~~~~~~

An event enters the notification service, which validates it and checks
for a duplicate. A preference check then applies opt-outs and quiet
hours: opted-out messages are dropped (and recorded as dropped), and
non-urgent messages during quiet hours wait in a scheduler. The rest go
to a queue, a worker calls the provider, and the provider reports a
delivery receipt back.

Tab 3: Retries and Duplicates
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 28 36 36

   * - Policy
     - What it does
     - Weak spot
   * - No retries
     - Gives up on the first failure
     - Every failure and throttled attempt is lost
   * - Immediate retries
     - Tries again on the next tick
     - Retries pile onto new arrivals: a retry storm
   * - Backoff with jitter
     - Waits longer each time, with randomness
     - Slower for the unlucky few

A second trap: the provider delivers the message but the acknowledgement
is lost, so you retry and the user gets it twice. The fix is an
**idempotency key**: a unique ID per notification that the provider (and
your own service) ignores the second time. See also
:doc:`delivery_semantics_interactive` and :doc:`resilience_patterns_interactive`.

The simulation uses fixed random numbers, so changing the policy is the
only difference between runs. Try: no retries, then immediate, then
backoff, then tick the idempotency box.

Tab 4: Priority and Back-Pressure
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A campaign and a login code share workers. Three designs:

* **One shared queue.** Codes wait behind the whole campaign.
* **Priority queue.** Urgent first. Uses all capacity, but bulk traffic
  can starve if urgent traffic surges.
* **Separate pools.** Reserved capacity for urgent messages. Guaranteed
  and isolated, but those workers idle when there is no urgent traffic
  and the campaign runs on fewer workers.

**Back-pressure** means slowing the senders when the consumers cannot
keep up: bounded queues, respecting each provider's rate limit, and
sending campaigns in controlled batches.

Tab 5: Architecture
~~~~~~~~~~~~~~~~~~~~~~~~

Click each box: event sources, the notification service, preferences,
scheduler, priority queues, channel workers, dead-letter queue,
providers, and the status store that receives delivery receipts. Keep a
fallback provider per channel in case the main one is down.

Tab 6: Interview Drill
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Twelve flashcards, same as in the other cases.

Case 4: Robot Fleet Telemetry
----------------------------------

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
~~~~~~~~~~~~~~~~~~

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
~~~~~~~~~~~~~~~~~~~

Move the sliders for fleet size, readings per second and reading size.
The raw stream is large, so decide at the edge what is worth sending: if
robots send one reading in ten, storage drops tenfold. Then look at the
**reconnect storm**: after an outage every robot uploads its backlog at
once. If ingest is sized close to the average load there is almost no
spare capacity to catch up, so draining takes very long. Size for the
storm, not just the average.

Tab 2: Robot to Cloud
~~~~~~~~~~~~~~~~~~~~~~~~~~

Drop the link, report some positions and a fault, then restore it. The
**edge agent** on the robot buffers while the link is down and flushes
when it returns. Each reading keeps the time it happened, so the cloud
store orders them correctly even though they arrived late. The buffer is
bounded: when it overflows, routine positions are dropped before faults.

Tab 3: Downsampling
~~~~~~~~~~~~~~~~~~~~~~~~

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
~~~~~~~~~~~~~~~~~~~~~

After an outage the buffered readings arrive in a burst. Grouped by
**arrival time** the robot looks frozen, then wild. Grouped by **event
time** every window has the right count, but a window must decide how
long to wait for stragglers. That wait is the **allowed lateness**: more
lateness captures more late data, but delays each result.

Tab 5: Architecture
~~~~~~~~~~~~~~~~~~~~~~~~

Click each box: robot, edge agent, ingest gateway, message log, stream
processor, time-series store, object storage for raw logs, alerting,
dashboard and the device registry. Bulk raw logs take a separate, slower
path (for example uploaded when the robot is docked on good wifi).

Tab 6: Interview Drill
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Twelve flashcards, same as in the other cases.

Case 5: Rate Limiter Service
---------------------------------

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
~~~~~~~~~~~~~~~~~~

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
~~~~~~~~~~~~~~~~~~~

Every request needs one check, so the check rate equals the request
rate. The counters themselves are small: even ten million clients with a
few rules each fit in a few gigabytes. So storage is not the problem. The
problem is the **delay and dependency** a check adds to every request.

Tab 2: Where Counters Live
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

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
~~~~~~~~~~~~~~~~~~~~

Two servers read the same count (9), both see "under the limit of 10",
and both allow a request. The real total is 11 but the store says 10: an
update was lost. The fix is to make check-and-update **one indivisible
step**: an atomic increment (or a small script run inside the store), so
the second server sees the real total and is denied.

Tab 4: When the Limiter Fails
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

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
~~~~~~~~~~~~~~~~~~~~~~~~

Click each box: clients, API gateway with limiter middleware, local
cache, rules service, counter store with shards and replicas, backends,
the 429 rejection response, and metrics. A **hot key** (one very busy
client) can overload a single shard: split its counter or count locally
and sync in batches.

Tab 6: Interview Drill
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Twelve flashcards, same as in the other cases.

Case 6: File Sync
----------------------

**Task:** design a Dropbox-style service that keeps a user's files
identical across their devices, with sharing, version history and offline
support.

**Analogy:** moving house with numbered boxes. If every box is re-labelled
whenever you add one item, the movers carry everything again. If boxes
keep their labels, only the changed box moves.

Play With It
~~~~~~~~~~~~~~~~~~

A sixth visualizer with the same six-tab shape. All numbers are
illustrative assumptions.

.. raw:: html

   <iframe id="sdViz6" src="_static/system_design_filesync_visualizer.html"
           title="File sync visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz6');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz6' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_filesync_visualizer.html>`__.

Tab 1: Size It
~~~~~~~~~~~~~~~~~~~

Two bills dominate: **storage** and **upload traffic**. Re-sending whole
files after every edit is wasteful when an edit changes only a small part.
Splitting files into chunks, and storing identical chunks once, cuts both.
The saving shrinks as the share of a file changed by one edit grows.

Tab 2: Chunks and Dedup
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each chunk is labelled by a **fingerprint**, a hash of its content. The
client sends only chunks whose fingerprint the server lacks.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 28 36 36

   * - Chunking
     - Insert bytes at the start
     - Weak spot
   * - Fixed size
     - Everything shifts, every chunk changes
     - A tiny edit resends the whole file
   * - Content-defined
     - Only the nearby chunk changes
     - More work to compute boundaries

**Deduplication**: if another user uploads content whose fingerprints are
already stored, nothing is uploaded; their file just points at the
existing chunks, with a reference count.

Tab 3: The Sync Flow
~~~~~~~~~~~~~~~~~~~~~~~~~

1. The laptop saves a new version and its agent finds the changed chunks.
2. The changed chunks go to the block store.
3. The metadata service commits the new version.
4. A notification tells the other devices "something changed".
5. The phone asks what changed since its last version and downloads only
   the missing chunks.

The notification carries no data, so it is cheap and loss-tolerant: a
device that misses it still catches up when it next checks or reconnects.

Tab 4: Conflicts
~~~~~~~~~~~~~~~~~~~~~

Each commit says which version it was based on. If the server has already
moved on, the commit is a **conflict**.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 24 38 38

   * - Strategy
     - Result
     - Cost
   * - Last writer wins
     - Latest commit overwrites
     - An edit is silently lost
   * - Keep both
     - A separate "conflicted copy" file is saved
     - A person must merge them

For files people care about, keeping both is the safer default.

Tab 5: Architecture
~~~~~~~~~~~~~~~~~~~~~~~~

Click each box: client agent, API gateway, metadata service and database,
block service with its chunk index, object storage, notification
service, garbage collector and sharing. Metadata (small, consistent) and
chunk data (huge, cheap) are stored separately on purpose.

Tab 6: Interview Drill
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Twelve flashcards, same as in the other cases.

What the Animation Simplifies
----------------------------------

* The toolkit's calculator assumes writes are spread evenly over the day
  and uses a single peak factor; real traffic has daily and weekly
  patterns.
* All numbers (users, rates, 100,000 connections per gateway, the 3×
  replication) are assumptions for teaching, not measurements.
* The network problems in tab 3 are a fixed script, not random.
* Real systems use more machinery: multiple regions, end-to-end
  encryption, key management, spam control, and rate limits.
* Four gateways and 24 members are the most tab 4 draws. Real groups and
  gateway counts are far larger.
* News feed: the 100,000 writes per second for fan-out workers, the 300
  accounts followed and 5 celebrities per reader are assumptions. Real
  ranking uses many signals and is far more elaborate than a single score.
* Notifications: the 70/25/5 channel split, provider rates, the 15%
  lost-acknowledgement chance and the 20-per-second worker capacity are
  assumptions. Real providers differ in limits, receipts and error codes.
* Time is in abstract ticks or seconds, and the retry run is a fixed
  script, not a live system.
* Fleet telemetry: fleet size, reading rates and sizes, the 8-slot
  buffer, the invented temperature signal and the outage lengths are
  assumptions. Real robots mix many sensors with different rates.
* The edge buffer in tab 2 is tiny so overflow is easy to see; real
  buffers use disk and hold far more.
* The stream-processing window logic in tab 4 is a simplified model of
  event-time windows with allowed lateness.
* Rate limiter: the 10-request limit, 4 servers, 1 ms store calls, and
  the backend capacity of 40 per second are assumptions. Real limiters
  use windows or buckets (see the rate limiting page), not a single
  counter reset.
* The race in tab 3 is shown as a fixed order of steps. Real races depend
  on timing and are harder to reproduce.
* File sync: file sizes, chunk size (4 MB), the 12-chunk file and the
  fingerprints (single letters) are simplified. Real systems use proper
  hashes and rolling-hash chunking.
* The conflict demo uses one short text; real files are often binary and
  cannot be merged automatically.
* The store is described as "partitioned by chat". The real choice of
  database depends on the team and workload; a wide-column store is
  only one common option.

Remember
-------------

* **Estimate first.** For chat, connections limit you before requests do.
* **Save, then deliver.** This is what makes "no lost messages" possible.
* **Retry plus message IDs** gives effectively-once delivery.
* **Sequence number per chat** gives ordering; global ordering is not needed.
* **Fan-out on write** for small groups, **on read** for huge ones.
* **Presence** is a heartbeat with a timeout, and the timeout is a trade-off.
* **Feed:** read-heavy, so build feeds ahead; push for normal accounts,
  pull for celebrities (hybrid).
* **Feed:** inboxes hold IDs only; use a cursor, not an offset, to page.
* **Notifications:** providers fail, so retry with backoff and jitter,
  never immediately in a wave.
* **Notifications:** an idempotency key stops duplicates; a dead-letter
  queue stops silent loss.
* **Notifications:** keep urgent messages away from bulk ones (priority
  queues or reserved pools).
* **Fleet:** filter and downsample at the edge; buffer when the link drops.
* **Fleet:** timestamp on the robot; group by event time, and choose an
  allowed lateness knowingly.
* **Fleet:** keep extremes in rollups; averages hide faults.
* **Fleet:** size ingest for the reconnect storm, not the average.
* **Rate limiter:** the check is on every request, so latency and
  dependency matter more than storage.
* **Rate limiter:** per-server counts are loose, a central count is exact
  but slow, and syncing in batches is the compromise.
* **Rate limiter:** make check-and-update one atomic step.
* **Rate limiter:** if the store fails, degrade accuracy (local limits)
  rather than availability.
* **File sync:** chunk the file, fingerprint the chunks, send only what
  the server lacks.
* **File sync:** content-defined chunking survives inserts; fixed-size
  does not.
* **File sync:** notify with "something changed", then let devices pull.
* **File sync:** detect conflicts with a base version; prefer keeping
  both copies over silently overwriting.
* **Toolkit:** estimate first, then ask which line (traffic, bandwidth,
  storage) is the biggest and design around it.
* Every box on the diagram should have a reason you can say aloud.

See Also
-------------

* :doc:`url_shortener_interactive`
* :doc:`rate_limiting_interactive`
* :doc:`delivery_semantics_interactive`
* :doc:`message_broker_interactive`
* :doc:`consistent_hashing_interactive`
* :doc:`database_sharding_interactive`
* :doc:`latency_numbers_interactive`
* :doc:`resilience_patterns_interactive`
