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
