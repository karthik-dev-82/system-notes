System Design Case 3: Notification Service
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

This is one of the worked cases from :doc:`system_design`. That page explains the five-step method and the toolkit, and defines terms such as QPS, fan-out and idempotent.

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
------------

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
--------------

Everyday traffic is modest. The **campaign blast** is what sets the
design: tens of millions of messages against a provider that accepts a
fixed number per second can take many minutes. During that time an
urgent login code must not wait in line.

Tab 2: The Pipeline
-------------------

An event enters the notification service, which validates it and checks
for a duplicate. A preference check then applies opt-outs and quiet
hours: opted-out messages are dropped (and recorded as dropped), and
non-urgent messages during quiet hours wait in a scheduler. The rest go
to a queue, a worker calls the provider, and the provider reports a
delivery receipt back.

Tab 3: Retries and Duplicates
-----------------------------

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
---------------------------------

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
-------------------

Click each box: event sources, the notification service, preferences,
scheduler, priority queues, channel workers, dead-letter queue,
providers, and the status store that receives delivery receipts. Keep a
fallback provider per channel in case the main one is down.

Tab 6: Interview Drill
----------------------

Twelve flashcards, same as in the other cases.

What This Case Simplifies
---------------------------

* Notifications: the 70/25/5 channel split, provider rates, the 15%
  lost-acknowledgement chance and the 20-per-second worker capacity are
  assumptions. Real providers differ in limits, receipts and error codes.
* Time is in abstract ticks or seconds, and the retry run is a fixed
  script, not a live system.

Remember
------------

* **Notifications:** providers fail, so retry with backoff and jitter,
  never immediately in a wave.
* **Notifications:** an idempotency key stops duplicates; a dead-letter
  queue stops silent loss.
* **Notifications:** keep urgent messages away from bulk ones (priority
  queues or reserved pools).

Where Next
------------

:doc:`system_design` for the method and the toolkit. Previous: :doc:`system_design_news_feed`. Next: :doc:`system_design_robot_fleet`.
