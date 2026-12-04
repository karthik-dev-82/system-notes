Conan: Play With It
=======================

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

Conan is a delivery service for C++ libraries. You hand it a shopping
list and it brings back the right libraries, plus the libraries *those*
need. This page makes the three confusing parts visible: how Conan
shops (cache first, warehouse second), why your **settings** decide which
prebuilt binary you get, and what the **generators** write so your build
system can find everything. For the file syntax and commands, see
:doc:`conan_package_manager`.

.. note::

   Terms used here. **Recipe**: the instructions Conan keeps for a
   library (``conanfile.py``). **Conan Center**: the public warehouse of
   recipes and prebuilt binaries. **Local cache**: the folder on your
   machine where Conan keeps what it has already fetched or built.
   **Settings**: facts about your build, such as OS, compiler and build
   type. **Option**: a choice about the library itself, such as ``shared``.
   **package_id**: a hash Conan computes from settings, options and
   requirement information; it names one specific binary. **Generator**:
   a piece of Conan that writes files for your build system. CMake is the
   build system used in the examples. The library list, versions, shelf
   contents and timings in the animation are simplified or invented.
   This page follows Conan 2.x.

Play With It
------------------

Three tabs. Tab 1 runs a shopping trip through the cache and the
warehouse. Tab 2 matches your settings against prebuilt binaries. Tab 3
shows the files the generators write and what CMake does with them. Use
the speed control and Pause to read each step.

.. raw:: html

   <iframe id="conanViz" src="_static/conan_visualizer.html"
           title="Conan: Play With It visualizer"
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
   #LightBlue:Read the requires list;
   #LightBlue:Work out dependencies of dependencies;
   if (package already in local cache?) then (yes)
     #LightGreen:Use the cached copy;
   else (no)
     #LightSalmon:Download from Conan Center;
     #LightGreen:Store in local cache;
   endif
   #GreenYellow:Run generators;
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
   #LightBlue:Compute package_id from your settings and options;
   if (matching prebuilt binary exists?) then (yes)
     #LightGreen:Download it, fast;
   else (no)
     if (using build equals missing?) then (yes)
       #LightSalmon:Build from source, slow;
       #LightGreen:Store the new binary in cache;
     else (no)
       #LightSalmon:Stop with a missing binary error;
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
------------

#. Conan checks the **local cache first**, then the warehouse, and it
   brings dependencies of dependencies with it.
#. Your **settings** decide the ``package_id``. No matching binary means
   a missing-binary error, unless ``--build=missing`` lets Conan build it.
#. **Generators** are the translator between Conan and your build
   system. Without them the libraries are downloaded but invisible.

See Also
--------------

:doc:`conan_package_manager` for the file syntax, commands and common
patterns. :doc:`spdlog_sinks_architecture` for a library you might
install through Conan.
