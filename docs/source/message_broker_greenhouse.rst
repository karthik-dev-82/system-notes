Greenhouse (MQTT Broker)
========================

40 growing zones, each with a device reporting temperature and humidity
every five seconds. Three consumers want the data: a grower dashboard,
an alert service, and a historian that stores readings. Later, an
energy-analysis service joins.

Play With It
--------------

.. raw:: html

   <iframe id="gHouse" src="_static/broker_architecture_visualizer.html#tab=2&solo=1"
           title="Greenhouse telemetry through an MQTT broker"
           style="width:100%; height:1700px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('gHouse');
     if (f && e.source === f.contentWindow && e.data && e.data.brokerVizHeight) {
       f.style.height = (e.data.brokerVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/broker_architecture_visualizer.html#tab=2>`__.

**Without a broker**, every device needs every consumer's address,
credentials and retry rules. Add the energy service and you touch every
device. That is up to 40 × 3 = 120 producer-to-consumer relationships
(a count of logical links, not necessarily TCP connections).

**With an MQTT broker**, devices publish once; consumers subscribe by topic.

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

Things to try:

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

What This Demo Simplifies
---------------------------

* Real MQTT brokers have many more settings than the few shown (session expiry, queue limits, MQTT 5 features).
* Only the historian can go offline, and its offline queue is one simple list. Real brokers have session expiry, per-client limits and storage rules.
* Delivery is drawn as one clean hop; real networks drop, delay and reorder. The delivery levels have their own page.
* The numbers (5-second readings, three zones) are made up for the story.

Where Next
----------------

:doc:`message_broker_interactive` for the overview and the full list of parts. Previous: :doc:`message_broker_queue_workbench`. Next: :doc:`message_broker_delivery_access`.
