Docker Dev Environment: Layers, Files and Settings
==================================================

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
