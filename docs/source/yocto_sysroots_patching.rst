Trying a Library Fix Locally: Play With It
==========================================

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

The question: "If I fix a bug in a library, does my project build and behave
correctly against it?" You can get an answer without rebuilding the whole
image, by swapping one file inside the target sysroot. The analogy: swapping
a part inside the model house to see if your furniture still fits. Fast, and
nobody else's model changed.

.. warning::

   This is a **local shortcut**, not the standard Yocto process. The standard
   route changes the library's recipe and rebuilds the image and SDK. The
   extensible SDK offers ``devtool`` for exactly this kind of work. Use the
   shortcut to test an idea quickly, then do the real update.

Play With It
--------------

.. raw:: html

   <iframe id="yoPatch" src="_static/yocto_sysroots_visualizer.html#tab=5&solo=1"
           title="Patching a library step by step"
           style="width:100%; height:860px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('yoPatch');
     if (f && e.source === f.contentWindow && e.data && e.data.yoctoVizHeight) {
       f.style.height = (e.data.yoctoVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/yocto_sysroots_visualizer.html#tab=5>`__.

This Proves, and This Does Not
--------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 50 50

   * - This proves
     - This does not prove
   * - The workspace compiles and links against your patched library
     - The device or runtime container uses the patched library
   * - Behaviour changes as expected on your machine
     - CI or another developer sees the same result
   * - You can roll the change back in one command
     - The fix survives a new SDK: a refresh overwrites it

When to Stop and Do It Properly
---------------------------------

Once the fix is confirmed, needs sharing, needs CI, must reach the device
image, or touches headers or the binary interface (**ABI**), stop. Change the
real source and recipe, rebuild the image and SDK, and rebuild your project
from those artifacts.

find_package: Config Mode and Module Mode
-------------------------------------------

``find_package(Foo)`` can find a package two ways.

* **Config mode:** the package ships its own ``FooConfig.cmake`` or
  ``foo-config.cmake``. Many popular libraries do.
* **Module mode:** a ``FindFoo.cmake`` script searches for the header and
  library. CMake looks for these only in ``CMAKE_MODULE_PATH``.

If a library installed ``libfoo.so`` and ``foo.h`` but neither CMake file, you
write a small finder yourself and point ``CMAKE_MODULE_PATH`` at it. The
analogy: config mode means the package came with its own address card; module
mode means you write instructions for a search party and tell CMake where
they are.

Quirks You Will Hit
---------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 32 40 28

   * - What you see
     - Why
     - What to do
   * - ``ls`` cannot find a file under ``$SYSROOT``
     - ``SYSROOT`` is not set in this terminal, so the path became the host's
     - Source the SDK script in each new terminal
   * - "Permission denied" while searching the sysroot
     - A few folders are root-only
     - Harmless: add ``2>/dev/null``
   * - A source or header file is missing
     - Debug-source and installed-header folders are not full source trees
     - Copy it from the library's repository
   * - Headers end up one folder too deep
     - ``cp -a dir dest`` creates ``dest`` as ``dir`` if ``dest`` does not exist
     - Create the destination first
   * - A file is silently skipped by a search pattern
     - The pattern did not allow digits in names
     - Use a pattern like ``[A-Za-z0-9_/]+``
   * - Same CMake error after fixing it
     - ``CMakeCache.txt`` remembers earlier results, including "not found"
     - Delete the build folder before reconfiguring
   * - A test framework is suddenly required
     - The project compares an option as text, so ``off`` is not ``OFF``
     - Pass the value exactly as the project expects
   * - ``ldd`` says a library is missing
     - ``ldd`` uses the host loader, which does not search the sysroot
     - Use ``readelf -d`` instead
   * - "undefined reference" after the swap
     - A symbol the original exported is missing
     - Do the symbol comparison first
   * - Headers appear flat after ``cmake --install``
     - Installed public headers lose their folders
     - Copy only the ``.so`` instead
   * - Green build, but the device still has the bug
     - The deploy bundle may not include the library
     - List the bundle with ``tar -tf``

What This Demo Simplifies
---------------------------

* The library is called ``libfoo`` and its files are made up.
* Real libraries have more dependencies and more build options.

Where Next
------------

:doc:`yocto_sysroots_interactive` for the overview. Previous: :doc:`yocto_sysroots_colcon`. Next: :doc:`yocto_sysroots_tests_glossary`.
