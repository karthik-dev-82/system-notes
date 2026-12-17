Tests That Look Green, and a Glossary
=====================================

A green result means "no step failed". It does not mean "every test I care
about ran and passed".

False Green Tests
-------------------

A test that was never registered never runs, and nothing fails. Common causes
in a ROS 2 workspace:

* The test registration sits inside ``if(BUILD_TESTING)``, and testing was
  turned off for the build.
* A test target exists but is attached to a different target than the one you
  ran.
* A package-select flag skipped the package that holds the tests.

So read the counts, not the colour:

.. code-block:: bash

   colcon test
   colcon test-result --verbose

If the total is zero, or a test you expect is missing from the list, the run
proved nothing. The analogy: a smoke alarm with no battery is very quiet.
Silence is not the same as "no fire".

Glossary
------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 22 48 30

   * - Term
     - What it is
     - Everyday picture
   * - **Yocto Project**
     - Tools and metadata for building custom embedded Linux
     - A factory that builds a whole operating system to order
   * - **OpenEmbedded**
     - The build framework and base metadata Yocto uses
     - The factory's rulebook
   * - **BitBake**
     - The engine that runs builds from recipes
     - The foreman reading the plans
   * - **Recipe**
     - A file describing how to fetch, build and package one piece of software
     - A single recipe card
   * - **Layer**
     - A folder of related recipes and settings
     - A chapter of the cookbook
   * - **Image**
     - The root filesystem built for the device
     - The finished house
   * - **SDK**
     - A package of cross tools and target files made from an image
     - A travel kit for building for that house
   * - **Extensible SDK, devtool**
     - A fuller SDK that can rebuild recipes; ``devtool`` edits and rebuilds them
     - A kit that includes the factory's tools
   * - **Sysroot**
     - A folder treated as ``/`` by some tool
     - A room used as the whole world
   * - **Native sysroot**
     - Programs that run on the build host
     - The toolbox
   * - **Target sysroot**
     - Files that belong to the device
     - The model house
   * - **environment-setup script**
     - Shell script that sets the compiler, sysroot and toolchain variables
     - Putting on the right uniform
   * - **OECORE_NATIVE_SYSROOT, OECORE_TARGET_SYSROOT**
     - Variables holding the two sysroot paths
     - Labels on the two doors
   * - **Toolchain file**
     - A CMake file saying which compiler to use and where to search
     - A note taped to the workshop door
   * - **colcon**
     - ROS 2's build tool: orders packages and runs each build
     - The expediter
   * - **package.xml**
     - A package's name, version and dependencies
     - The label on each box
   * - **install/ and setup scripts**
     - colcon's output prefix, and the scripts that put it on your search paths
     - The assembled furniture and its instructions
   * - **Underlay, overlay**
     - An existing set of packages, and a workspace layered on top of it
     - A base map and a transparent sheet over it
   * - **ELF**
     - The file format for Linux programs and libraries
     - The shipping label format
   * - **NEEDED, SONAME**
     - The libraries a binary asks for, and the name a library gives itself
     - A shopping list, and the name on the shop's sign
   * - **RPATH, RUNPATH**
     - Folders recorded in a binary for the loader to search
     - A sticky note saying "check here first"
   * - **ABI**
     - Application binary interface: the rules binaries use to call each other
     - The plug shape on a power cord
   * - **DESTDIR**
     - A prefix added in front of every install path
     - A staging table in front of the shelf
   * - **find_package (config, module)**
     - Two ways CMake finds a dependency
     - An address card, or a search party
   * - **CMakeCache.txt**
     - CMake's memory of earlier configure results
     - Notes that can go stale
   * - **readelf -d, nm -D**
     - Show a binary's tags, and the symbols a library exports
     - Reading the label, and the table of contents

What to Read First
--------------------

In your own project, look first at: the SDK's ``environment-setup`` script, the
toolchain file it points to, your top-level ``CMakeLists.txt``, and how tests
are registered.

Where Next
------------

:doc:`yocto_sysroots_interactive` for the overview. Previous: :doc:`yocto_sysroots_patching`.
