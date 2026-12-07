Conan Package Manager Guide
=============================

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

.. contents:: On this page
   :local:
   :depth: 1

What is Conan?
--------------------

Conan = Amazon Prime for C++ libraries. Just like Amazon delivers
packages to your door, Conan delivers code libraries to your project.
No more hunting down dependencies manually.

The Problem It Solves
----------------------------

Building C++ projects without Conan is like building a LEGO spaceship
when the special pieces are scattered in different friends' houses.
You'd have to:

* Visit each friend's house
* Figure out which version fits
* Carry them all back
* Keep track of everything

Conan is your delivery service that knows exactly what you need and
brings it to you.

How Conan Works
------------------------

.. code-block:: text

   Your Project -> Shopping List (conanfile) -> Conan -> Package Warehouse -> Your Computer

1. Write what you need in ``conanfile.txt``
2. Give the list to Conan
3. Conan finds packages in the warehouse
4. Downloads the right versions
5. Installs them locally
6. Ready to use in your project

Key Terms
--------------

.. list-table:: Terms used here
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Recipe**
     - The instructions Conan keeps for a library (``conanfile.py``)
     - A cooking recipe card
   * - **Conan Center**
     - The public warehouse of recipes and prebuilt binaries
     - A big public warehouse
   * - **Local cache**
     - The folder on your machine where Conan keeps what it has already fetched or built
     - Your own pantry shelf
   * - **Settings**
     - Facts about your build, such as OS, compiler and build type
     - The kitchen you cook in
   * - **Option**
     - A choice about the library itself, such as ``shared``
     - A choice in the recipe, like "with or without nuts"
   * - **package_id**
     - A hash Conan computes from settings, options and requirement information; it names one specific binary
     - A label that identifies exactly one jar on the shelf
   * - **Generator**
     - A piece of Conan that writes files for your build system
     - A translator that writes notes your build tool can read

.. note::

   CMake is the build system used in the examples. The library list,
   versions, shelf contents and timings in the animation are simplified
   or invented. This page follows Conan 2.x.

Play With It
-------------------

Three tabs, each explained in the sections right below it. Tab 1 runs a
shopping trip through the local cache and the warehouse. Tab 2 shows why
your settings decide which prebuilt binary you get. Tab 3 shows what the
generators write for CMake. Use the speed control and Pause to read each
step. The library list, versions, shelf contents and timings are
simplified or invented for teaching.

.. raw:: html

   <iframe id="conanViz" src="_static/conan_visualizer.html"
           title="Conan visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('conanViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'conanViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/conan_visualizer.html>`__.

How Conan Shops
---------------------

.. uml::

   !theme plain
   start
   :Read the requires list; <<#LightBlue>>
   :Work out dependencies of dependencies; <<#LightBlue>>
   if (package already in local cache?) then (yes)
     :Use the cached copy; <<#LightGreen>>
   else (no)
     :Download from Conan Center; <<#LightSalmon>>
     :Store in local cache; <<#LightGreen>>
   endif
   :Run generators; <<#GreenYellow>>
   stop

Things to try in tab 1:

#. Tick ``libcurl`` only and press **conan install .** Notice you asked
   for one library and Conan resolved several. The dashed boxes are
   libraries you did not ask for. A delivery that arrives with its own
   batteries.
#. Run it again. Every package turns green: **found in the local
   cache**, nothing downloaded. Conan never re-buys what is already in
   your pantry.
#. Tick one more library and run again. Only the new package, plus
   anything *it* needs that you do not have yet, travels from the
   warehouse.
#. Press **Clear local cache** and run again to see the full trip.

Why Settings Matter: Binaries Are Made to Measure
------------------------------------------------------

A prebuilt library is a compiled file, and a compiled file only fits the
exact setup it was compiled for. A shoe in your size, not a poncho.
Conan turns your settings and options into a ``package_id``. Any change
to them gives a different id, and a prebuilt binary is usable only when
its id matches yours.

.. uml::

   !theme plain
   start
   :Compute package_id from your settings and options; <<#LightBlue>>
   if (matching prebuilt binary exists?) then (yes)
     :Download it, fast; <<#LightGreen>>
   else (no)
     if (using build equals missing?) then (yes)
       :Build from source, slow; <<#LightSalmon>>
       :Store the new binary in cache; <<#LightGreen>>
     else (no)
       :Stop with a missing binary error; <<#LightSalmon>>
     endif
   endif
   stop

Things to try in tab 2:

#. Leave Linux, gcc-12, Release, static and press **conan install .**
   The settings match a binary on the shelf, so it is downloaded.
#. Switch to Debug and shared. The id changes and nothing on the shelf
   matches. Press plain **conan install .** and read the **Missing
   binary** error.
#. Now press ``--build=missing``. Conan compiles the library for your
   exact settings. It works, but compare the made-up timings: seconds to
   download against minutes to build.
#. Install the same settings again. It is already in the cache, so it
   is instant.

**This is why ``--build=missing`` exists.** It tells Conan to build from
source only for packages whose binary is not found. The docs also
describe patterns, such as ``--build=missing:zlib*``, to limit this to
chosen packages.

What Generators Do
------------------------

Conan fetches libraries. Your build system still has to *find* them.
Generators are the translator: they write the files that tell CMake
where the libraries are and which settings to use.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 26 74

   * - Generator
     - What it does for CMake
   * - ``CMakeToolchain``
     - Writes ``conan_toolchain.cmake`` (and may write CMake preset files).
       You pass it with ``-DCMAKE_TOOLCHAIN_FILE=conan_toolchain.cmake`` so
       CMake builds with the settings Conan used.
   * - ``CMakeDeps``
     - Writes the per-library files that make ``find_package(ZLIB)`` and
       targets like ``ZLIB::ZLIB`` work.

Things to try in tab 3:

#. Keep both ticked, press **conan install .** then **cmake
   (configure)**. Both libraries are found.
#. Untick ``CMakeDeps``, install, and configure. ``find_package(fmt)``
   fails because there is no file to read. For ``ZLIB`` CMake may
   instead find a copy on the system by itself, which is not the one
   Conan prepared. That is a quiet bug worth knowing about.
#. Untick ``CMakeToolchain``. The libraries are found but CMake builds
   with its own defaults instead of the settings of the binaries.

Other build systems have their own pairs, for example
``MSBuildToolchain``/``MSBuildDeps`` for Visual Studio.

Conanfile Structure Explained
------------------------------------

Option 1: Simple conanfile.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   # === WHAT YOU NEED (Dependencies) ===
   [requires]
   boost/1.82.0        # Need Boost library, version 1.82.0
   openssl/3.0.5       # Need OpenSSL for encryption
   zlib/1.2.13         # Need zlib for compression

   # === HOW TO PACKAGE IT ===
   [generators]
   CMakeToolchain # Writes a toolchain file CMake reads automatically
   CMakeDeps      # Writes find_package() config files for each dependency

   # === SPECIAL SETTINGS ===
   [options]
   boost/*:shared=True    # Want Boost as shared library (.dll/.so)
   openssl/*:shared=False # Want OpenSSL as static library (.lib/.a)

   # === WHERE FILES GO ===
   [layout]
   cmake_layout   # Predefined folder layout for CMake projects

Option 2: Python conanfile.py (more power!)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: python

   from conan import ConanFile

   class MyProjectConan(ConanFile):
       # === BASIC INFO ===
       name = "MyGame"                     # Your project name
       version = "1.0"                     # Your version
       settings = "os", "compiler", "arch" # What affects the build

       # === WHAT YOU NEED ===
       requires = [
           "sdl/2.0.20",        # Graphics library
           "openal/1.22.2",     # Sound library
           "bullet3/3.24",      # Physics library
       ]

       # === BUILD SETTINGS ===
       default_options = {
           "sdl/*:shared": True,    # SDL as shared library
           "bullet3/*:shared": False, # Bullet as static library
       }

       # === HOW TO BUILD ===
       generators = "CMakeToolchain", "CMakeDeps"  # Modern CMake integration

.. note::

   This guide targets **Conan 2.x**, the current major version. If
   you run into a tutorial or an older codebase using ``from conans
   import ConanFile`` (plural) or generators named ``cmake``,
   ``cmake_find_package``, or ``cmake_find_package_multi``, that's
   Conan 1.x -- those generator names were removed in 2.x in favor of
   ``CMakeToolchain``/``CMakeDeps``, shown throughout this page. Check
   ``conan --version`` if you're not sure which one a project expects.

   Also note: Conan 2's ``conanfile.txt`` has no ``[imports]`` section.
   Its sections are ``[requires]``, ``[tool_requires]``,
   ``[test_requires]``, ``[generators]``, ``[options]`` and ``[layout]``.
   Old tutorials that copy DLLs with ``[imports]`` are Conan 1.x; in
   Conan 2 that file copying is done in a recipe's ``generate()``
   method. Options are written ``package/*:option=value``, and the Conan
   docs recommend setting option values in profile files rather than
   ``conanfile.txt``.

Key Sections Breakdown
------------------------------

``[requires]`` -- Your Shopping List
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Lists all the libraries you need with exact versions:
``library_name/version``. Think of it as "I need this exact LEGO set
number."

``[generators]`` -- The Translator
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Tells Conan how to explain the libraries to your build system --
``CMakeToolchain``/``CMakeDeps`` for CMake projects,
``MSBuildToolchain``/``MSBuildDeps`` for Visual Studio,
``AutotoolsToolchain``/``AutotoolsDeps`` for Make-based/Autotools
projects.

``[options]`` -- Customization
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Fine-tune how libraries are built: ``shared=True/False`` for dynamic
(``.dll``/``.so``) vs. static (``.lib``/``.a``), ``with_ssl=True/False``
to include SSL support or not.

``[layout]`` -- Folder Layout
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Picks a predefined folder layout by name (``cmake_layout`` or
``vs_layout``) so generated files land in a predictable place.

Essential Conan Commands
------------------------------

.. code-block:: bash

   # Install all dependencies from conanfile
   conan install .

   # Build from source any package whose prebuilt binary is missing
   conan install . --build=missing

   # Search for available packages on a remote
   conan search boost -r=conancenter

   # Show the dependency graph for a package
   conan graph info .

   # Create your own package (name/version come from the recipe)
   conan create .

   # Upload a package to a remote (requires an explicit remote and confirmation)
   conan upload mypackage/1.0 -r=myremote --confirm

Real-World Example: Game Project
------------------------------------------

.. code-block:: ini

   [requires]
   # Graphics & Window
   sdl/2.26.5
   glew/2.2.0
   # Audio
   openal/1.22.2
   # Physics
   box2d/2.4.1
   # Networking
   libcurl/8.2.1
   # Compression
   zlib/1.3

   [generators]
   CMakeToolchain
   CMakeDeps

   [options]
   sdl/*:shared=True
   libcurl/*:with_ssl=True
   libcurl/*:with_zlib=True

Why Each Part Matters
------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 35 45

   * - Section
     - Purpose
     - Without it
   * - ``requires``
     - Lists dependencies
     - You'd manually download each library
   * - ``generators``
     - Build system integration
     - You'd manually configure build paths
   * - ``options``
     - Customizes libraries
     - You'd get default settings (might not work)
   * - ``layout``
     - Predefined folder layout
     - You'd choose and manage the folder structure yourself

Tips for Success
----------------------

* **Start simple** -- use ``conanfile.txt`` first, upgrade to ``.py``
  when needed
* **Lock versions** -- always specify exact versions (``1.82.0``, not
  just ``1.82``)
* **Use** ``--build=missing`` -- builds packages if pre-built ones
  don't exist
* **Check Conan Center** -- most popular libraries are already there
* **Test locally** -- run ``conan install .`` before pushing code

Common Patterns
----------------------

For a Modern C++ Project
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   [requires]
   fmt/10.1.0            # Better string formatting
   spdlog/1.12.0         # Fast logging
   catch2/3.4.0          # Testing framework
   nlohmann_json/3.11.2  # JSON handling

   [generators]
   CMakeToolchain
   CMakeDeps

For a Game Project
~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   [requires]
   sfml/2.6.0        # Simple multimedia library
   imgui/1.89.8      # Immediate mode GUI
   bullet3/3.24      # Physics
   lua/5.4.6         # Scripting

   [generators]
   CMakeToolchain
   CMakeDeps

For a Network Application
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   [requires]
   boost/1.82.0
   openssl/3.1.2
   libcurl/8.2.1
   protobuf/3.21.12

   [generators]
   CMakeToolchain
   CMakeDeps

What the Animation Simplifies
----------------------------------

* Dependencies are simplified. Real packages have more and their
  dependencies vary by version and option.
* The ``package_id`` here is an invented hash so you can watch it
  change. Conan computes the real one from settings, options and
  requirement information.
* The shelf, the timings (about 2 seconds against about 90) and the
  library list are invented. Real Conan Center has far more binaries.
* Real CMake errors and generated file names vary by package. The
  animation shows the idea, not exact output.
* ``conanfile.txt`` and ``conanfile.py`` both go through these same
  steps, so the animation does not separate them.

Remember
-------------

* **Conan** = your package delivery robot
* **conanfile** = your shopping list
* **Conan Center** = the warehouse
* **generators** = the translator
* **local cache first**, then the warehouse; dependencies of dependencies come along
* **settings** decide the ``package_id``; no matching binary means a
  missing-binary error unless ``--build=missing`` lets Conan build it

With Conan, setting up a complex C++ project goes from hours to
minutes.
