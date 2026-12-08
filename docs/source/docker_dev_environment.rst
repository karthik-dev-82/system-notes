Docker Container Architecture Guide
=======================================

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

Understanding how the ``development`` repo's dev environment is built,
using plain-language analogies.

.. note::
   This page describes the setup in
   `karthik-dev-82/development <https://github.com/karthik-dev-82/development>`_
   specifically (``Dockerfile``, ``.devcontainer/devcontainer.json``, and
   ``docker-compose.yml``), verified directly against that repo -- not a
   generic Docker tutorial.

What is This?
------------------

Think of your Docker container like a custom-built treehouse -- it's your
perfect coding workspace that has everything you need, works the same way
every time, and can be rebuilt from scratch if needed.

The Big Picture
--------------------

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   skinparam roundcorner 15
   rectangle "Your Computer" as host {
     rectangle "VS Code" as vscode #LightBlue
     rectangle "Docker Engine" as docker #LightGreen
     rectangle "Your Project Files" as files #LightYellow {
       note right: src/, docs/, etc.
     }
   }
   rectangle "Docker Container" as container #LightCoral {
     rectangle "Ubuntu 24.04" as ubuntu #White
     rectangle "Development Tools" as tools #LightGray
     rectangle "Your Code (Mounted)" as code #LightYellow
   }
   vscode -down-> docker : "Opens container"
   docker -down-> container : "Runs"
   files -down-> code : "Shared/Mounted"
   vscode -down-> container : "Connects to"
   note bottom of container
     Everything you need:
     * C++ compiler (GCC 13, Clang 17)
     * Python 3 + venv
     * Node.js 20
     * ROS2 Jazzy
     * Rust toolchain
     * Libraries & tools
   end note

**Analogy:** Your computer is like a neighborhood, Docker is like a
construction company, and the container is your custom treehouse with all
your favorite tools inside.

.. code-block:: text

   Your Computer
   ├── Docker Engine (the actual container runtime)
   │   ├── Manages all containers
   │   ├── Builds images
   │   └── Runs containers
   │
   ├── VS Code
   │   └── Tells Docker Engine: "Build & run a container for me"
   │
   └── docker-compose.yml
       └── Tells Docker Engine: "Run these containers for me"

.. note::
   VS Code's ``.devcontainer/devcontainer.json`` points straight at the
   ``Dockerfile`` (``"dockerFile": "../Dockerfile"``) -- it does **not**
   reference ``docker-compose.yml`` at all. So opening this repo in VS
   Code only ever creates the one development container; it never starts
   the database containers from ``docker-compose.yml``. If you want those,
   you have to start them yourself (see :ref:`docker-compose-workflow`).

The Parts
------------

The overview covers the big picture and the startup sequence. The parts below go deeper.

* :doc:`docker_dev_files`: the Dockerfile, devcontainer.json, docker-compose.yml and the installed tools
* :doc:`docker_dev_filesystem`: layers, file system, mounting and container settings
* :doc:`docker_dev_workflows`: devcontainer versus Compose, troubleshooting, and development versus deployment

.. toctree::
   :maxdepth: 1
   :hidden:

   docker_dev_files
   docker_dev_filesystem
   docker_dev_workflows

How It All Works Together
------------------------------

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   actor "You" as user
   participant "VS Code" as vscode #LightGreen
   participant "Docker" as docker #LightBlue
   participant "Container" as container #LightSalmon
   participant "Your Files" as files #GreenYellow
   user -> vscode : Open project folder
   vscode -> vscode : Detect .devcontainer/
   vscode -> user : "Reopen in Container?"
   user -> vscode : Click "Reopen"
   vscode -> docker : Read Dockerfile
   docker -> docker : Build image (if needed)
   note right: Uses cached layers\nfor speed!
   docker -> container : Create container
   container -> container : fix-dns.sh, setup-git.sh,\nfix-permissions.sh
   container -> files : Mount project files
   vscode -> container : Connect
   vscode -> vscode : Install extensions
   vscode -> user : Ready!
   note over container
     Now your code is
     inside the container,
     but you edit it in
     VS Code normally!
   end note

**Step-by-step flow:**

1. You open VS Code in your project folder
2. VS Code notices ``.devcontainer/devcontainer.json``
3. You click "Reopen in Container"
4. Docker reads the ``Dockerfile`` blueprint
5. Docker builds the container (uses cache if nothing changed)
6. Container starts and runs ``fix-dns.sh``, then ``setup-git.sh``, then
   ``fix-permissions.sh``
7. Your files are mounted (shared) into the container
8. VS Code connects to the container
9. Extensions install automatically
10. You're ready to code

The Complete Startup Sequence
----------------------------------

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   start
   :You: Open VS Code;
   :VS Code: Detect devcontainer.json;
   if (Container image exists?) then (no)
     :Docker: Read Dockerfile;
     :Docker: Build image\n(layer by layer);
     note right
       First time: several minutes
       Next time: cached!
     end note
   else (yes)
     :Docker: Use cached image;
   endif
   :Docker: Create container from image;
   :Docker: Mount your project files;
   :Container: Start Ubuntu;
   :Run: fix-dns.sh;
   note right: Must run first --\nnetwork depends on it
   :Run: setup-git.sh;
   :Run: fix-permissions.sh;
   :Run: npm install;
   :VS Code: Connect to container;
   :VS Code: Install extensions;
   :Ready to code!;
   stop

``postCreateCommand`` chains these with ``&&`` in a strict sequence --
DNS, then git, then permissions, then package installs, then
``npm install`` -- because DNS has to work before anything that
touches the network can run.

Key Concepts to Remember
-----------------------------

1. Images vs Containers
~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   rectangle "Dockerfile" as dockerfile #FFF9C4
   rectangle "Docker Image" as image #E3F2FD
   rectangle "Docker Container" as container #C8E6C9
   dockerfile -down-> image : "docker build"
   image -down-> container : "docker run"
   note right of dockerfile
     Blueprint/Recipe
   end note
   note right of image
     Built from Dockerfile
     Like a frozen snapshot
     Read-only
   end note
   note right of container
     Running instance of image
     Like a live environment
     Can change
   end note
   note bottom of container
     Image = Cookie cutter
     Container = Actual cookie

     One image, many containers!
   end note

2. Volumes (File Sharing)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   Host Computer          Container
   ─────────────         ──────────
   project/      <──────> /workspaces/development/
      main.cpp              main.cpp

   Same file, two views!

3. Layers (Caching)
~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   Changed something in Layer 8 of the Dockerfile?
   Layers 1-7: Reused (fast!)
   Layers 8-9: Rebuilt

   This is why layer order matters!

Summary
------------

Your Docker container is:

* Built from a ``Dockerfile`` (the blueprint)
* Configured by ``devcontainer.json`` (the settings)
* Optionally paired with ``docker-compose.yml`` (separate services --
  opt-in, not automatic)
* Sharing your project files via mounting
* Isolated from your main computer
* Reproducible -- same every time
* Fast, due to layer caching

**Benefits:**

* Works the same on everyone's computer
* No "it works on my machine" problems
* Easy to reset (just rebuild!)
* All tools pre-installed
* Isolated (won't mess up your computer)

Quick Reference
--------------------

**Starting the container** (in VS Code):

1. Open project
2. Press ``F1``
3. Type "Reopen in Container"
4. Press Enter
5. Wait for build (first time only)

**Rebuilding** (if you change the ``Dockerfile``):

1. Press ``F1``
2. Type "Rebuild Container"
3. Press Enter

**Viewing containers:**

.. code-block:: bash

   # See running containers
   docker ps

   # Enter container shell
   docker exec -it dev-container bash

Common Questions
---------------------

**Q: Why does the first build take so long?**
A: Building all layers from scratch. Next time: cached = fast!

**Q: Will my files be lost if I stop the container?**
A: No! Your project files are on your computer, just shared with the
container.

**Q: Can I use multiple terminals?**
A: Yes! Each terminal in VS Code connects to the same container.

**Q: What if I break something?**
A: Just rebuild the container -- it resets to the ``Dockerfile``!
