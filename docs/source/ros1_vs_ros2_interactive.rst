ROS 1 vs. ROS 2: Play With It
====================================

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

A robot's software is split into many small programs called **nodes**:
one reads the camera, one plans a path, one works out joint angles. ROS
is the plumbing that lets them find each other and exchange data. The
biggest difference between ROS 1 and ROS 2 is *how they find each
other*: ROS 1 uses one central program, ``roscore``, as a phone book,
while ROS 2 has no central program and lets nodes discover each other
directly.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Node**
     - One small program in a robot's software, such as a camera reader
     - One member of a crew
   * - **roscore**
     - ROS 1's central program that nodes register with
     - A central phone book
   * - **Topic (pub/sub)**
     - A named channel that nodes publish to and subscribe from
     - A radio channel
   * - **Service (request/response)**
     - A call where one node asks and another answers
     - Phoning someone and waiting for the answer
   * - **Parameter**
     - A named setting nodes can read
     - A setting on a shared notice board
   * - **Discovery**
     - How nodes find each other
     - How people in a building learn who is where

Play With It
------------------

The two panels run the same scenario side by side, deliberately slowed
down so each message can be read. Use the four tabs to switch between
discovery, topics, services and parameters. On the first tab, kill
``roscore`` and watch ROS 1 fail to register nodes while ROS 2 carries
on.

.. raw:: html

   <iframe id="rosViz" src="_static/ros1_vs_ros2_visualizer.html"
           title="ROS 1 vs ROS 2 architecture visualizer"
           style="width:100%; height:1300px; border:1px solid #cdd6cc; border-radius:4px; background:#070b14;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('rosViz');
     if (f && e.source === f.contentWindow && e.data && e.data.rosVizHeight) {
       f.style.height = (e.data.rosVizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/ros1_vs_ros2_visualizer.html>`__.

Things to Try
--------------

* Tab 1: press the **Kill roscore** button and watch ROS 1 fail to register nodes while ROS 2 carries on.
* Restart roscore and see what has to be relaunched.
* Tabs 2-4: compare topics, services and parameters side by side and note which one differs most between the two.

What Changes, Side by Side
---------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 40 40

   * - Topic
     - ROS 1
     - ROS 2
   * - Discovery
     - Every node registers with ``roscore``
     - Nodes find each other through the middleware, DDS by default
   * - Topics (publish and subscribe)
     - The master tells the subscriber where publishers are; data then
       flows directly over TCPROS or UDPROS
     - Publishers and subscribers match directly, subject to Quality of
       Service (QoS) settings
   * - Services (request and reply)
     - Client asks the master for the server's address, then calls it
     - Request and reply travel on two underlying topics (``rq/`` and
       ``rr/`` with DDS); clients can call asynchronously
   * - Parameters
     - One global parameter server inside the master
     - Each node holds its own parameters, changed through services

What the Animation Leaves Out
------------------------------------

* **Killing roscore does not stop existing streams.** Topic connections
  already open keep carrying data. What breaks is finding anything new.
* **Restarting roscore is not enough.** The new master knows nothing
  about nodes that were already running, so they have to be relaunched
  to register again.
* **How a ROS 1 subscriber learns about publishers.** The reply to its
  registration lists the current publishers. The master calls
  ``publisherUpdate()`` later, when that list changes.
* **ROS 1 parameters are pulled.** A node sees a new value when it asks
  the server again (or subscribes to changes), not because the server
  pushes it by default.
* **QoS has to be compatible.** A subscriber that demands *reliable*
  delivery will not connect to a publisher that only offers
  *best effort*. The widget always sets both sides the same.
* **ROS 2 parameters must be declared** by the node before they can be
  set, unless the node explicitly allows undeclared ones.
* **DDS is the default, not the only option.** ROS 2 also supports
  other middleware, such as Zenoh, which handles discovery
  differently and can involve a router. Some DDS setups also use a
  discovery server where network multicast is unavailable.
* **ROS 1 is past end of life.** Its last distribution, Noetic, stopped
  receiving official updates on 31 May 2025.

Remember
------------

#. ROS 1 needs ``roscore`` to *introduce* nodes to each other; the data
   itself already flowed directly between them.
#. ROS 2 removes that central introducer: nodes discover one another.
#. QoS is the new thing to get right. Mismatched settings mean two
   nodes see each other and still exchange nothing.
#. Parameters moved from one shared server to each node.

See Also
--------------

:doc:`lidar_slam` and :doc:`slam_scan_matching_interactive` for the
kind of work robot nodes actually do. :doc:`tcp_udp_interactive` for
the TCP and UDP transports underneath. :doc:`rest_vs_rpc_interactive`
for the remote-procedure-call idea that ROS 1's XML-RPC control calls
belong to.
