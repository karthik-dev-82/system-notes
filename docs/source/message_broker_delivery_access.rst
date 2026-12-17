Delivery Levels, Sharing and Access
===================================

This page isolates three rules that sit on top of basic publish and subscribe.

Play With It
--------------

.. raw:: html

   <iframe id="dAccess" src="_static/broker_architecture_visualizer.html#tab=7&solo=1"
           title="QoS levels, shared subscriptions and access rules"
           style="width:100%; height:1250px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('dAccess');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=7>`__.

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

Things to try:

#. Tick "Network drops a delivery or its ack" and compare the three
   levels. QoS 0 loses messages, QoS 1 duplicates them, QoS 2 suppresses
   the repeat.
#. Switch the subscribers to "share one stream" and publish four times.
   Each gets two.
#. Press the two red buttons and watch the broker refuse them.

What This Demo Simplifies
---------------------------

* QoS here covers one hop, and QoS 2 is shown as "duplicate suppressed" without its full four-step handshake.
* Shared subscriptions are round-robin; real brokers offer other strategies.
* Access rules are a fixed short list. Real brokers match rules by client identity and topic pattern.

Where Next
----------------

:doc:`message_broker_interactive` for the overview and the full list of parts. Previous: :doc:`message_broker_greenhouse`. Next: :doc:`message_broker_image_jobs`.
