Docker Dev Environment: Layers, Files and Settings
==================================================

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

Part of the :doc:`docker_dev_environment` guide: how the image is built in layers, where files live, how folders are mounted, and the container settings that matter.

.. contents:: On this page
   :local:
   :depth: 1

Container Layers (The Cake Analogy)
----------------------------------------

Think of the Docker image as a layer cake:

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   rectangle "Docker Image Layers" {
     rectangle "Layer 9: Python venv + Rust" as l9 #FFEB3B
     rectangle "Layer 8: C++ Libraries" as l8 #FFC107
     rectangle "Layer 7: ROS2" as l7 #FF9800
     rectangle "Layer 6: Modern CLI Tools" as l6 #FF5722
     rectangle "Layer 5: Node.js" as l5 #F44336
     rectangle "Layer 4: Compilers" as l4 #E91E63
     rectangle "Layer 3: Debug Tools" as l3 #9C27B0
     rectangle "Layer 2: System Packages" as l2 #673AB7
     rectangle "Layer 1: Ubuntu Base" as l1 #512DA8
   }
   l9 -down-> l8
   l8 -down-> l7
   l7 -down-> l6
   l6 -down-> l5
   l5 -down-> l4
   l4 -down-> l3
   l3 -down-> l2
   l2 -down-> l1
   note right of l1
     Each layer is
     cached separately.

     If you change Layer 8,
     only 8-9 rebuild!

     Layers 1-7 are reused
     from cache = FAST!
   end note

**Why layers matter:**

* **Caching:** unchanged layers don't rebuild (saves time!)
* **Sharing:** multiple containers can share base layers (saves space!)
* **Debugging:** can see exactly what changed

File System: Where Everything Lives
----------------------------------------

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   folder "/" as root {
     folder "workspaces" {
       folder "development" #FFEB3B
     }
     folder "opt" {
       folder "ros/jazzy" #E3F2FD
       folder "python-dev" #FFF9C4
     }
     folder "usr" {
       folder "bin" {
         file "g++" #E8F5E9
         file "python3" #E8F5E9
         file "node" #E8F5E9
       }
       folder "lib"
     }
   }
   note right of development
     YOUR PROJECT FILES
     (mounted from host)
   end note
   note right of lib
     Libraries like
     Boost, gRPC
   end note
   note bottom of root
     The "development" folder is special:
     it's YOUR files from your computer,
     shared with the container!

     Changes here affect BOTH places!
   end note

**Key paths** (all verified against the actual ``Dockerfile`` and
``docker-compose.yml``):

* ``/workspaces/development`` → your project files (mounted/shared).
  This is VS Code's own default mount path for the plain-Dockerfile
  flow described above -- ``/home/developer/workspace`` only shows up
  if you switch to the Compose-based flow (see
  :ref:`docker-compose-workflow`), since that path comes from
  ``docker-compose.yml``'s volume mount, not from the ``Dockerfile``.
* ``/opt/ros/jazzy`` → ROS2 installation
* ``/opt/python-dev`` → the Python virtualenv with pytest, black, poetry,
  numpy, pandas, fastapi, etc.
* ``/usr/bin`` → compilers and tools (``g++``, ``python3``, ``node``)
* ``/usr/lib`` → libraries (Boost, gRPC, etc.)

How File Mounting Works
----------------------------

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   rectangle "Your Computer" as host {
     folder "project/" as host_project #FFF9C4 {
       file "main.cpp"
       file "README.md"
       folder "src/"
     }
   }
   rectangle "Docker Container" as container {
     folder "/workspaces/development/" as container_workspace #FFF9C4 {
       file "main.cpp"
       file "README.md"
       folder "src/"
     }
   }
   host_project <-down-> container_workspace : "Mounted\n(Synchronized)"
   note bottom of container_workspace
     MAGIC: These are the
     SAME files!

     Edit in VS Code -> Changes instantly
     appear in container

     Compile in container -> Output
     appears on your computer
   end note

Analogy: it's like having a magic window between your room and your
treehouse -- whatever you put on the desk appears in both places!

Important Container Settings
---------------------------------

Network Mode: ``--network=host``
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   rectangle "Your Computer Network" as host_network {
     cloud "Internet" as internet
     rectangle "localhost:3000" as host_port
   }
   rectangle "Container" as container {
     rectangle "App listening\non port 3000" as app
   }
   internet <-down-> host_port
   host_port <-down-> app : "Direct access\n(host mode)"
   note right of container
     With --network=host:
     Container uses your computer's
     network directly.

     localhost:3000 in container =
     localhost:3000 on your computer!
   end note

Privileged Mode: ``--privileged``
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Analogy: giving the container a "master key" -- it can do special things
like access USB devices, run Docker inside Docker, or attach a debugger
with full system access.

**Important:** only use this in development, not in production!

DNS Settings
~~~~~~~~~~~~~~

The container does **not** use ``--dns=8.8.8.8``/``--dns=1.1.1.1``
flags -- ``devcontainer.json`` says so explicitly in a comment: those
flags are silently *ignored* by Docker once ``--network=host`` is set.
DNS is instead fixed by a dedicated ``.devcontainer/fix-dns.sh``
script, which runs **first** in ``postCreateCommand`` -- before
``setup-git.sh`` or anything that needs to reach the network --
because, as the repo's own comment puts it, "everything else depends
on working DNS."

Analogy: rather than handing the container a couple of phone numbers to
try, the setup script rewires its phone line directly so it can dial out
at all.

Where Next
------------

:doc:`docker_dev_environment` for the overview. Previous: :doc:`docker_dev_files`. Next: :doc:`docker_dev_workflows`.
