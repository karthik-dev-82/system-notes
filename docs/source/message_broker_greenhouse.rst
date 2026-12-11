Greenhouse (MQTT Broker): Play With It
======================================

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
