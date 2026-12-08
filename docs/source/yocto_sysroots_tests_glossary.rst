Tests That Look Green, and a Glossary
=====================================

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
