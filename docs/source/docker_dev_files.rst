Docker Dev Environment: The Files and What Gets Installed
=========================================================

Part of the :doc:`docker_dev_environment` guide: the three files that define the container, and the tools installed inside it.

The Three Main Files
-------------------------

1. Dockerfile - The Blueprint
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

This is like a recipe or instruction manual for building your container.

**What it does:**

* Starts with Ubuntu 24.04 (like choosing the foundation)
* Installs compilers, languages, and tools (adding rooms and furniture)
* Sets up the environment (decorating and organizing)

**Structure** (the real build order, in nine stages):

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   rectangle "Dockerfile Layers" {
     rectangle "1: Base -- Ubuntu 24.04" as base #E8F5E9
     rectangle "2: System packages + build tools" as system #FFF9C4
     rectangle "3: Debug/monitoring tools (gdb, htop, ...)" as debug #FFE0B2
     rectangle "4: Compilers -- GCC 13, Clang 17" as compilers #FFECB3
     rectangle "5: Node.js 20" as nodejs #C8E6C9
     rectangle "6: Modern CLI tools (ripgrep, tmux, ...)" as cli #DCEDC8
     rectangle "7: ROS2 Jazzy (ros-base)" as ros2 #B2DFDB
     rectangle "8: C++ libraries (Boost, gRPC, ...)" as cpp_libs #F8BBD0
     rectangle "9: Python venv + Rust/Cargo tools" as pyrust #CE93D8
   }
   base -down-> system
   system -down-> debug
   debug -down-> compilers
   compilers -down-> nodejs
   nodejs -down-> cli
   cli -down-> ros2
   ros2 -down-> cpp_libs
   cpp_libs -down-> pyrust
   note right of pyrust
     Each layer builds on
     the previous one,
     like stacking blocks!
     A change to one layer
     only invalidates the
     cache from there down.
   end note

**Key sections explained:**

*Layer 1: Foundation (Ubuntu)*

.. code-block:: dockerfile

   FROM ubuntu:24.04

Analogy: choosing the foundation of your treehouse -- Ubuntu 24.04 is a
stable, modern base.

*Layer 2-3: Essential and debugging tools*

.. code-block:: dockerfile

   RUN apt-get install build-essential cmake ninja-build git curl
   RUN apt-get install gdb valgrind strace htop net-tools

Analogy: installing basic tools -- hammer, nails, saw, and a flashlight
for when something goes wrong.

*Layer 4: Modern compilers*

.. code-block:: dockerfile

   RUN apt-get install gcc-13 g++-13 clang-17 libc++-17-dev

Analogy: getting the latest power tools that understand modern C++23
features.

*Layer 5: Node.js*

.. code-block:: bash

   curl -fsSL https://deb.nodesource.com/setup_20.x | bash -

Analogy: adding a JavaScript workshop to your treehouse.

*Layer 7: ROS2*

.. code-block:: dockerfile

   RUN apt-get install ros-jazzy-ros-base python3-rosdep python3-colcon-common-extensions

Analogy: installing a robotics lab in your workspace -- but note this
installs ``ros-jazzy-ros-base``, the minimal headless ROS2 package
set, not ``ros-jazzy-desktop``. It does **not** include GUI tools like
``rviz2`` or ``rqt``; those would need to be added separately.

*Layer 8: C++ libraries*

.. code-block:: dockerfile

   RUN apt-get install libboost-all-dev libgrpc++-dev libgtest-dev \
       libspdlog-dev libopencv-dev libeigen3-dev nlohmann-json3-dev

Analogy: stocking your workshop with pre-made parts you can use in your
projects.

*Layer 9: Python environment and Rust*

.. code-block:: dockerfile

   RUN python3 -m venv /opt/python-dev \
       && /opt/python-dev/bin/pip install pytest black mypy poetry numpy pandas fastapi
   RUN curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y

The ``Dockerfile`` also installs the full Rust toolchain via
``rustup``, then uses ``cargo`` to build several modern CLI tools:
``bat``, ``eza``, ``bottom``, ``procs``, ``dust``, ``delta``, and
``hyperfine``. The generated ``~/.bashrc`` then aliases the classics
over to them -- ``cat`` -> ``bat``, ``ll``/``la``/``l`` -> ``eza``
(plain ``ls`` is never aliased -- only its longer variants are),
``find`` -> ``fd``, ``grep`` -> ``rg``, ``ps`` -> ``procs``, ``top`` ->
``bottom``. If a command feels unusually fast or colorful in this
container, that's why.

2. devcontainer.json - The Configuration
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

This tells VS Code how to use the container and what extras to add.

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   package "devcontainer.json" {
     rectangle "Container Settings" as settings #E3F2FD
     rectangle "VS Code Extensions (30+)" as extensions #F3E5F5
     rectangle "Post-Create Scripts" as scripts #E8F5E9
   }
   note right of settings
     * Which Dockerfile to use
     * Network settings
     * Security options
   end note
   note right of extensions
     * C++ IntelliSense
     * Python tools
     * ROS2, Git, Docker
     * RST/PlantUML support
   end note
   note right of scripts
     * fix-dns.sh (runs FIRST)
     * setup-git.sh
     * fix-permissions.sh
     * npm install
   end note
   settings -down-> extensions
   extensions -down-> scripts

**Key parts:**

*Docker settings*

.. code-block:: json

   "dockerFile": "../Dockerfile",
   "runArgs": [
     "--privileged",
     "--network=host",
     "--cap-add=SYS_PTRACE",
     "--security-opt=seccomp:unconfined"
   ]

Analogy: telling the construction crew where the blueprint is and giving
them special permissions (like letting them access the neighborhood
internet directly, or attach a debugger to any process).

*Extensions (a handful of the 30+ actually configured)*

.. code-block:: json

   "extensions": [
     "ms-vscode.cpptools",
     "ms-python.python",
     "ms-vscode.cmake-tools",
     "ms-iot.vscode-ros2",
     "eamodio.gitlens"
   ]

Analogy: installing special gadgets in your treehouse -- a C++ reading
lamp, Python toolbox, CMake workbench, and a robotics corner.

*Post-create command*

The real ``postCreateCommand`` is a single chained script, and **order
matters**:

.. code-block:: bash

   ./.devcontainer/fix-dns.sh && \
   ./.devcontainer/setup-git.sh && \
   ./.devcontainer/fix-permissions.sh && \
   sudo apt-get install -y ros-jazzy-std-srvs libspdlog-dev && \
   npm install --silent

Analogy: final touches after building -- but you have to fix the phone
line (DNS) before you can call anyone (fetch packages), which is why
that step runs first.

.. _docker-compose-workflow:

3. docker-compose.yml - The Neighborhood Plan
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

This can run multiple containers together (like having different
buildings in your neighborhood) -- separately from whatever VS Code is
doing.

.. uml::

   !theme plain
   skinparam backgroundColor #FEFEFE
   top to bottom direction
   package "Docker Compose Services" {
     rectangle "dev-environment\n(container: dev-container)" as dev #81C784
     note right of dev
       Main workspace, no
       Compose "profile" --
       starts by default
     end note
     rectangle "postgres\n(container: dev-postgres)" as postgres #64B5F6
     note right of postgres
       profile: database
       opt-in only!
     end note
     rectangle "redis\n(container: dev-redis)" as redis #FFB74D
     note right of redis
       profile: cache
       opt-in only!
     end note
     rectangle "mongodb\n(container: dev-mongodb)" as mongo #BA68C8
     note right of mongo
       profile: mongodb
       opt-in only!
     end note
   }
   dev --> postgres : Can reach via\nlocalhost (host networking)
   dev --> redis : Can reach via\nlocalhost (host networking)
   dev --> mongo : Can reach via\nlocalhost (host networking)

Analogy: your treehouse (dev container) is the main building, but you can
add separate buildings for storage (databases) that all connect via paths
(network) -- except none of those extra buildings get built unless you
explicitly ask for them.

What Gets Installed
------------------------

C++ Development
~~~~~~~~~~~~~~~~~~

* GCC 13 (C++23 support)
* Clang 17 (alternative compiler)
* CMake + Ninja (build system)
* Boost libraries (utilities)
* gRPC + Protocol Buffers (networking)
* Google Test / Google Mock (testing)
* spdlog + fmt (logging)
* OpenCV, Eigen3 (math/vision)
* clang-format, clang-tidy, cppcheck (code quality)

Python Development
~~~~~~~~~~~~~~~~~~~~~

* Python 3 in a dedicated venv at ``/opt/python-dev``
* pytest, mypy, black, isort
* Poetry (dependency management)
* NumPy, Pandas, Matplotlib, Jupyter
* FastAPI, Flask, SQLAlchemy

Node.js Development
~~~~~~~~~~~~~~~~~~~~~~

* Node.js 20 (via NodeSource)
* npm
* TypeScript, ts-node, nodemon

ROS2 Robotics
~~~~~~~~~~~~~~~~

* ROS2 Jazzy -- ``ros-jazzy-ros-base`` (headless; **no** rviz2/rqt by
  default)
* colcon (build tool)
* rosdep (dependencies)

Rust & Modern CLI Tools
~~~~~~~~~~~~~~~~~~~~~~~~~~

* Rust toolchain via ``rustup``
* ``bat`` (better ``cat``), ``eza`` (better ``ls``), ``bottom`` (better
  ``top``), ``procs`` (better ``ps``), ``dust`` (disk usage), ``delta``
  (better diffs), ``hyperfine`` (benchmarking)
* Aliased over the originals in ``~/.bashrc``: ``cat``/``find``/
  ``grep``/``ps``/``top`` all quietly point at the Rust versions, and
  so do ``ll``/``la``/``l`` (plain ``ls`` itself is left alone)

Where Next
------------

:doc:`docker_dev_environment` for the overview. Next: :doc:`docker_dev_filesystem`.
