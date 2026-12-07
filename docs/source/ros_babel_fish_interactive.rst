ros_babel_fish: Play With It
================================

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

**ros_babel_fish** lets a ROS program subscribe to *any* topic without
knowing the message type when the program is compiled. The analogy is
JSON parsing, but for ROS messages: you do not need a struct for every
possible shape, you read fields by name at runtime. The name is a nod to
a universal translator that understands any language.

.. list-table:: Terms used here
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **ROS**
     - The Robot Operating System, middleware where programs (nodes) exchange messages over named topics
     - A radio network: each programme listens to the channels it cares about
   * - **Message**
     - A packet of data sent from one node to others
     - A single radio announcement
   * - **Topic**
     - A named channel that messages travel on
     - A radio channel name
   * - **Message type**
     - The exact shape of a message, such as ``sensor_msgs/Image``
     - The form layout: which boxes, in which order
   * - **Typed (strongly typed)**
     - The program is compiled against each message type it uses
     - A printed form: the boxes are fixed before you start
   * - **Dynamic**
     - The shape is discovered while the program runs
     - A blank page: you read the layout as you go
   * - **MQTT**
     - A lightweight publish/subscribe protocol (see :doc:`message_broker_interactive`)
     - A noticeboard with simple rules

.. note::

   Topic names and values in the animation are made up.

Play With It
------------------

Three tabs. Tab 1 adds topics the typed way and the BabelFish way. Tab 2
follows one message through BabelFish's four stages. Tab 3 shows where a
mistake surfaces in each approach.

.. raw:: html

   <iframe id="babelViz" src="_static/ros_babel_fish_visualizer.html"
           title="ros_babel_fish: Play With It visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('babelViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'babelViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/ros_babel_fish_visualizer.html>`__.


The Problem It Solves
---------------------------

In normal ROS you must:

#. Know the message type ahead of time, for example ``sensor_msgs/Image``.
#. Compile against that message package.
#. Hardcode the type in your subscriber.

The consequence: **add a new topic and you recompile.**

.. code-block:: cpp

   // Without ros_babel_fish: hardcode each type
   ros::Subscriber sub1 = nh.subscribe<sensor_msgs::Image>("/camera", ...);
   ros::Subscriber sub2 = nh.subscribe<nav_msgs::Odometry>("/odom", ...);
   // You must know ALL message types in advance

   // With ros_babel_fish: subscribe to everything
   babel_fish::BabelFish fish;
   fish.subscribe("/#", callback);
   // Handles ANY message type automatically

Things to try in tab 1:

#. In **Normal ROS (typed)** mode press **A new topic appears**. The new
   message flies in and gets **dropped**, because no subscriber was
   compiled for its type. Press **Edit code and recompile** to fix it and
   watch the recompile counter go up.
#. Switch to **ros_babel_fish** and press the same button. The message is
   handled with no code change. The recompile counter stays at 0.
#. Keep adding topics in both modes and compare the counters.

How It Works Under the Hood
---------------------------------

BabelFish reads the message definition at runtime instead of compile
time. When a message arrives it consults the ROS message registry to
learn the shape of the bytes, then decodes them into a generic compound
object you read by field name.

.. uml::

   !theme plain
   start
   :Bytes arrive from the topic; <<#LightBlue>>
   :Look up the message definition at runtime; <<#LightSalmon>>
   :Deserialise bytes into fields; <<#LightGreen>>
   :Hand back a compound object read by field name; <<#GreenYellow>>
   stop

Things to try in tab 2:

#. Press **Send a message through** and watch the packet move through
   four stages. The second stage is the trick: the program asks the
   registry what the shape is, *while running*.
#. Notice nothing is recompiled between messages. The same four stages
   serve the next topic.

A Typical Use: Forward Everything
---------------------------------------

Picture a bridge program that mirrors a robot's ROS traffic to the
outside world. With BabelFish it can:

* Subscribe to every ROS topic automatically with a wildcard.
* Convert any message to JSON without hardcoded types.
* Publish the result to MQTT.
* Need zero configuration when new topics are added.

So it handles many topics with no topic-specific code.

The Trade-Offs
--------------------

BabelFish is not free.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 28 72

   * - Cost
     - What it means
   * - Slower than typed access
     - Every field lookup is a string-keyed dictionary read instead of a
       struct member access. Fine for a bridge that forwards to MQTT and is
       not in a tight loop. Probably not fine for high-rate control loops.
   * - Errors move to runtime
     - Typing ``"hedaer"`` instead of ``"header"`` is not caught by the
       compiler. You find out only when a message arrives.
   * - No static analysis
     - The IDE cannot autocomplete ``compound["..."]``, list the available
       fields, or refactor across uses.

It is the right tool when flexibility matters more than performance and
type safety, which is exactly a forwarding bridge's situation. It is the
wrong tool for a controller.

Things to try in tab 3:

#. Look up ``header.seq``. Both sides succeed.
#. Look up ``hedaer.seq``. The typed side reports a **compile error**,
   caught before the robot ever runs. The dynamic side reports a
   **runtime error**, only when a message arrives.
#. Tick **ROS2 definition**. The field is gone from the message. See the
   migration note below.

Migration Note: ROS2
--------------------------

Generic wrapper code, such as a watchdog that can attach to any topic
without knowing its type, may use BabelFish for exactly this dynamic
reason. Such a wrapper often carries a BabelFish specialisation alongside
the typed one.

When migrating to ROS2, **both specialisations break the same way.** Both
pull ``header.seq``, and that field has been removed in ROS2. The
BabelFish version does not get a free pass for being dynamic: the field
genuinely is not in the message definition any more, so the runtime
lookup ``compound["header"]["seq"]`` will fail.

What the Animation Simplifies
----------------------------------

* The typed side's "compile error" is simulated: it reports the same
  missing field the dynamic side finds, but earlier. A real build would
  fail with the compiler's own message.
* The four-stage view is a teaching summary of the idea in your notes,
  not a trace of the library's internal code.
* The message values and topic list are made up. The ``header.seq``
  removal in ROS2 is as stated in your notes.

Remember
------------

#. Typed ROS gives compile-time safety, but each new topic means a
   recompile.
#. BabelFish gives runtime flexibility, but typos and missing fields show
   up late, and lookups are slower.
#. Dynamic does not rescue you from a field that no longer exists.
#. Use it where flexibility wins (forwarding many topics). Avoid it where
   speed matters (control loops).

See Also
--------------

:doc:`ros1_vs_ros2_interactive` for how ROS 1 and ROS 2 differ.
:doc:`message_broker_interactive` for the publish/subscribe idea behind
the MQTT side of a forwarding bridge.
