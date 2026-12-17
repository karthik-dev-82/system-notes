System Design Case 3: Notification Service
==========================================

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
