System Design Case 2: News Feed
===============================

This is one of the worked cases from :doc:`system_design`. That page explains the five-step method and the toolkit, and defines terms such as QPS, fan-out and idempotent.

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
------------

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
--------------

With the defaults, people open the feed ten times for each post they
write, so it is **read-heavy**. That argues for pre-building feeds. But
copying every post to every follower turns each post into hundreds of
writes, and a post from a 10-million-follower account into 10 million.
Cheap reads and cheap writes pull in opposite directions.

Tab 2: Push vs Pull
-------------------

Switch between the two strategies, publish, and open a feed. The counters
show the trade: push costs 1 + N writes per post and 1 read per open;
pull costs 1 write per post and one read per followed author per open.

Tab 3: The Celebrity Problem
----------------------------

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
----------------------

Part A: the inbox holds only post IDs. Opening the feed reads the inbox,
adds recent celebrity posts, merges and orders them, then fills in the
details in one batch lookup. Ordering can be by time or by a relevance
score.

Part B: scrolling. **Offset** pagination ("skip what I loaded") repeats
an item when a new post arrives at the top. A **cursor** ("older than the
last item I saw") does not. Try both with the "new post arrives" button.

Tab 5: Architecture
-------------------

Click each box: API gateway, feed service (read path), post service
(write path), queue and fan-out workers, inbox store, post store with a
cache, follow graph, and optional ranking. Publishing returns quickly
because fan-out happens afterwards through a queue.

Tab 6: Interview Drill
----------------------

Twelve flashcards, same as in the chat case.

What This Case Simplifies
---------------------------

* News feed: the 100,000 writes per second for fan-out workers, the 300
  accounts followed and 5 celebrities per reader are assumptions. Real
  ranking uses many signals and is far more elaborate than a single score.

Remember
------------

* **Feed:** read-heavy, so build feeds ahead; push for normal accounts,
  pull for celebrities (hybrid).
* **Feed:** inboxes hold IDs only; use a cursor, not an offset, to page.

Where Next
------------

:doc:`system_design` for the method and the toolkit. Previous: :doc:`system_design_chat`. Next: :doc:`system_design_notifications`.
