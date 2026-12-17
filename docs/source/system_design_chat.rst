System Design Case 1: Chat / Messaging
======================================

This is one of the worked cases from :doc:`system_design`. That page explains the five-step method and the toolkit, and defines terms such as QPS, fan-out and idempotent.

**Task:** design a messaging service like a phone chat app: one-to-one
and group chat, sent / delivered / read status, offline delivery, and
message history.

Play With It
------------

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
--------------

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
-------------------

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
------------------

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
--------------------------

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
-------------------

Click each box to see why it exists and what it costs: clients, load
balancer, gateways, message service, session map, message store, queue
and push notifier, and the media store with a CDN. Photos and videos
bypass the message path: the message carries only a link.

Tab 6: Interview Drill
----------------------

Twelve flashcards. Answer out loud, reveal, then mark "I knew it" or
"Review again". Restart drills only the cards you marked.

What This Case Simplifies
---------------------------

* All numbers (users, rates, 100,000 connections per gateway, the 3×
  replication) are assumptions for teaching, not measurements.
* The network problems in tab 3 are a fixed script, not random.
* Real systems use more machinery: multiple regions, end-to-end
  encryption, key management, spam control, and rate limits.
* Four gateways and 24 members are the most tab 4 draws. Real groups and
  gateway counts are far larger.
* The store is described as "partitioned by chat". The real choice of
  database depends on the team and workload; a wide-column store is
  only one common option.

Remember
------------

* **Estimate first.** For chat, connections limit you before requests do.
* **Save, then deliver.** This is what makes "no lost messages" possible.
* **Retry plus message IDs** gives effectively-once delivery.
* **Sequence number per chat** gives ordering; global ordering is not needed.
* **Fan-out on write** for small groups, **on read** for huge ones.
* **Presence** is a heartbeat with a timeout, and the timeout is a trade-off.

Where Next
------------

:doc:`system_design` for the method and the toolkit. Next: :doc:`system_design_news_feed`.
