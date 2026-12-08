Docker Dev Environment: Workflows and Deployment
================================================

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

Part of the :doc:`docker_dev_environment` guide: the two ways to run the containers, how to troubleshoot them, and how a development container differs from a deployment one.

VS Code Devcontainer vs Docker Compose
-------------------------------------------

**Understanding two different workflows**

When you work with this project, you have two separate ways to run
Docker containers. This often causes confusion!

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   package "Your Project Files" {
     file ".devcontainer/\ndevcontainer.json" as devconfig #E3F2FD
     file "Dockerfile" as dockerfile #FFF9C4
     file "docker-compose.yml" as compose #FFE0B2
   }
   package "Workflow 1: VS Code Devcontainer" {
     rectangle "VS Code" as vscode1 #81C784
     rectangle "vsc-development-xxx\n(Auto-created)" as vsc_container #C8E6C9
     devconfig -down-> vscode1
     dockerfile -down-> vscode1
     vscode1 -down-> vsc_container : "Creates & manages"
   }
   package "Workflow 2: Docker Compose" {
     rectangle "docker-compose up" as compose_cmd #FF8A65
     rectangle "dev-container\n(service: dev-environment)" as dev_container #FFCCBC
     rectangle "dev-postgres\n(profile: database)" as postgres #FFCCBC
     rectangle "dev-redis\n(profile: cache)" as redis #FFCCBC
     compose -down-> compose_cmd
     compose_cmd -down-> dev_container : "Starts (default)"
     compose_cmd -down-> postgres : "Only with\n--profile database"
     compose_cmd -down-> redis : "Only with\n--profile cache"
   }
   note right of vsc_container
     This is what you use
     when coding in VS Code!
   end note
   note right of dev_container
     This is separate!
     Not used by VS Code
     by default
   end note

Workflow 1: VS Code Devcontainer (what you're likely using)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

When you do this:

.. code-block:: bash

   cd /path/to/project
   code .
   # Click "Reopen in Container"

**What happens:**

1. VS Code reads ``.devcontainer/devcontainer.json``
2. Builds from your ``Dockerfile``
3. Creates a new container with a name like ``vsc-development-abc123``
4. Installs VS Code extensions inside
5. Mounts your project files
6. You code inside this container

Container name pattern: ``vsc-*`` (managed by VS Code).

To see it:

.. code-block:: bash

   docker ps --filter "name=vsc-"

Workflow 2: Docker Compose (separate services)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

When you do this:

.. code-block:: bash

   docker-compose up -d

**What actually happens:** only the ``dev-environment`` service starts
(container name ``dev-container``) -- because it's the only service
without a ``profiles:`` entry. ``postgres``, ``redis``, and ``mongodb``
each require their profile to be enabled, or the service to be named
explicitly:

.. code-block:: bash

   # Starts nothing extra beyond dev-environment
   docker-compose up -d

   # Starts postgres too, by naming it explicitly
   docker-compose up -d postgres

   # Or enable a whole profile
   docker-compose --profile database up -d

Container names: ``dev-container``, ``dev-postgres``, ``dev-redis``,
``dev-mongodb`` (all defined in ``docker-compose.yml``).

Why Your Docker Desktop Shows the Compose Containers as Stopped
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

This is normal! Here's why:

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   rectangle "Docker Desktop View" {
     rectangle "vsc-development-abc123\n(RUNNING)" as vsc #C8E6C9
     rectangle "dev-container\n(STOPPED)" as dev #FFCDD2
     rectangle "dev-postgres\n(STOPPED)" as postgres #FFCDD2
     rectangle "dev-redis\n(STOPPED)" as redis #FFCDD2
   }
   actor "You Coding\nin VS Code" as user
   user -down-> vsc : "Connected here"
   note right of vsc
     This is your actual
     development container!

     Created by VS Code
     Has all your tools
     You're coding here
   end note
   note right of dev
     This container is NOT used
     by VS Code's devcontainer flow!

     It's from docker-compose.yml
     Only starts with:
     docker-compose up
   end note

**Key insight:** VS Code creates its own container (``vsc-*``) and
doesn't use the ``dev-environment`` service from ``docker-compose.yml``.
Both can exist, but they serve different purposes -- and the database
services need their profile enabled before they'll even attempt to start.

Which Workflow Should You Use?
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Use VS Code Devcontainer when:**

* You want seamless VS Code integration
* You're coding and need IntelliSense, debugging
* You want automatic extension installation
* You don't need to run services independently

Command: just ``code .`` and click "Reopen in Container".

**Use Docker Compose when:**

* You need database services (PostgreSQL, Redis, MongoDB)
* You want to run services without VS Code
* You're testing multi-container applications
* You need services available to other applications

Command: ``docker-compose --profile database --profile cache up -d``.

**Use both when** you're coding in VS Code *and* need databases running
alongside:

.. code-block:: bash

   # 1. Start the services you need (profiles required!)
   docker-compose --profile database --profile cache up -d

   # 2. Open VS Code
   code .
   # Click "Reopen in Container"

   # Now you have:
   # - VS Code container for development
   # - Database services running alongside, reachable via localhost

Checking What's Running
~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # See VS Code's container
   docker ps --filter "name=vsc-"

   # See docker-compose containers
   docker-compose ps

   # See ALL containers
   docker ps -a

Making VS Code Use Docker Compose Instead
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

If you want VS Code to attach to the Compose-managed service instead of
building its own container, edit ``.devcontainer/devcontainer.json``:

.. code-block:: json

   {
     "name": "Development Environment",

     "dockerComposeFile": "../docker-compose.yml",
     "service": "dev-environment",
     "workspaceFolder": "/home/developer/workspace",

     "customizations": {
       "vscode": {
         "extensions": []
       }
     }
   }

Then rebuild (``F1`` → "Rebuild Container"). Now VS Code uses the
``dev-environment`` service directly, instead of building a separate
``vsc-*`` container from the plain ``Dockerfile``.

Quick Comparison
~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 35 40

   * - Feature
     - VS Code Devcontainer
     - Docker Compose
   * - Container name
     - ``vsc-development-*``
     - ``dev-container``, ``dev-postgres``, etc.
   * - Started by
     - VS Code
     - ``docker-compose up`` (databases need ``--profile``)
   * - Purpose
     - Coding environment
     - Services & infrastructure
   * - VS Code integration
     - Automatic
     - Manual attach required
   * - Extensions
     - Auto-installed
     - Manual setup
   * - Multiple services
     - Single container
     - Many containers (opt-in via profiles)
   * - Can run together?
     - Yes
     - Yes

Common Scenarios
~~~~~~~~~~~~~~~~~~~

**"I just want to code":**

.. code-block:: bash

   code .
   # Click "Reopen in Container"
   # Done!

**"I need a database while coding":**

.. code-block:: bash

   # Start database (profile required)
   docker-compose up -d postgres

   # Then code
   code .
   # Click "Reopen in Container"
   # Both running!

**"I want everything in docker-compose":**

.. code-block:: bash

   # Option A: point devcontainer.json at docker-compose.yml (see above)
   # Option B: just use docker-compose directly, with the profiles you need
   docker-compose --profile database --profile cache --profile mongodb up -d
   # Then attach VS Code to the running container:
   # Extensions > Docker > right-click container > "Attach VS Code"

Troubleshooting
~~~~~~~~~~~~~~~~~~

**"I don't see my VS Code container in Docker Desktop!"**

Docker Desktop's UI sometimes doesn't prominently show devcontainers.
Check manually:

.. code-block:: bash

   docker ps --filter "name=vsc-"

**"Why is 'dev-container' stopped if I'm coding?"**

Because VS Code created a different container (``vsc-*``). The
``dev-container`` service from ``docker-compose.yml`` isn't being used
unless you started it yourself. This is normal.

**"Can I see what's inside the VS Code container?"**

Yes. Get the container name first, then exec into it:

.. code-block:: bash

   docker ps --filter "name=vsc-"
   docker exec -it vsc-development-abc123 bash

**"How do I stop the VS Code container?"**

Either close the VS Code window, or click "Reopen Folder Locally" in VS
Code. The container stops automatically when VS Code disconnects.

Summary
~~~~~~~~~

* VS Code's devcontainer flow creates its own container (``vsc-*``)
* ``docker-compose`` creates separate service containers
  (``dev-container``, and the databases *only if their profile is
  enabled*)
* Both can run simultaneously -- they don't conflict
* The compose-managed ``dev-container`` being stopped while you code is
  normal
* You're coding in the ``vsc-*`` container, not ``dev-container``

Development vs Deployment Containers
-----------------------------------------

**Simple answer: this repo only has development containers right now.**

.. code-block:: text

   Current Setup:
   ├── Development Container (VS Code creates this: vsc-development-*)
   │   └── Has: all dev tools, compilers, debuggers, testing frameworks
   │
   └── Optional Service Containers (from docker-compose, profile-gated)
       ├── dev-postgres (database for development)
       ├── dev-redis (cache for development)
       └── dev-mongodb (document db for development)

All of these are for development only -- they're heavy, feature-rich, and
designed for building or testing code. There is no separate production
``Dockerfile`` in the repo.

The Two-Container Analogy
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Think of it like a kitchen:

**Development container = professional kitchen**

* Every tool imaginable
* All the ingredients
* Recipe books
* Huge workspace
* Typical size: several GB

**Deployment container (hypothetical -- doesn't exist yet here) = food
delivery box**

* Only the finished dish
* Minimal packaging
* No cooking tools
* Just what's needed to serve
* Typical size: tens to a couple hundred MB

Key Differences
~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 40 40

   * - Aspect
     - Development Container
     - Deployment Container
   * - Purpose
     - Build, test, debug code
     - Run production app
   * - Size
     - Several GB
     - Tens to ~200 MB
   * - Contains
     - Compilers, dev tools, tests
     - Only compiled app + runtime
   * - Security
     - Privileged mode, full access
     - Restricted, hardened
   * - Who uses it
     - You, the developer
     - End users / production servers

Bottom Line
~~~~~~~~~~~~~

* You currently have: development containers only
* You don't have: deployment/production containers
* This is normal: most projects start with a dev-only setup
* When needed: add production Dockerfiles later, once ready to deploy

Where Next
------------

:doc:`docker_dev_environment` for the overview. Previous: :doc:`docker_dev_filesystem`.
