System Design: Method and Worked Cases
==========================================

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

This page teaches the method once and gives you a toolkit. Each worked
case then has its own page, so you can take one at a time. More cases will
be added the same way.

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

The Parts
------------

Each worked case has its own page, with its own demo and notes. Read them in any order.

* :doc:`system_design_chat`: Chat / Messaging.
* :doc:`system_design_news_feed`: News Feed.
* :doc:`system_design_notifications`: Notification Service.
* :doc:`system_design_robot_fleet`: Robot Fleet Telemetry.
* :doc:`system_design_rate_limiter`: Rate Limiter Service.
* :doc:`system_design_file_sync`: File Sync.

.. toctree::
   :maxdepth: 1
   :hidden:

   system_design_chat
   system_design_news_feed
   system_design_notifications
   system_design_robot_fleet
   system_design_rate_limiter
   system_design_file_sync

What the Animation Simplifies
-------------------------------

* The toolkit's calculator assumes writes are spread evenly over the day
  and uses a single peak factor; real traffic has daily and weekly
  patterns.

* Each case page lists what its own demo simplifies.

Remember
------------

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

Also related:

* :doc:`architectural_patterns`: the shapes systems take
