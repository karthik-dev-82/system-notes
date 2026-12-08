colcon in a Cross-Build: Play With It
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

**colcon** is the build tool for ROS 2 workspaces. It does not compile
anything itself. It finds the packages, decides the order, runs the right
build for each one, and organises the results. The analogy: an expediter in a
kitchen. They decide which dish goes on the stove first, and the cooks do the
cooking.

Play With It
--------------

Step through a three-package workspace. The highlighted state boxes change at
each step.

.. raw:: html

   <iframe id="yoColcon" src="_static/yocto_sysroots_visualizer.html#tab=4&solo=1"
           title="colcon step by step"
           style="width:100%; height:760px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('yoColcon');
     if (f && e.source === f.contentWindow && e.data && e.data.yoctoVizHeight) {
       f.style.height = (e.data.yoctoVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/yocto_sysroots_visualizer.html#tab=4>`__.

What colcon Needs From You
----------------------------

* **The SDK environment script, sourced first.** It points the compiler and
  the sysroot variables at the cross tools.
* **The toolchain file, passed through to CMake.** With
  ``--cmake-args -DCMAKE_TOOLCHAIN_FILE=…``, every package is configured for
  the device.
* **A way to find dependencies in the target sysroot.** CMake must see the
  device's copies of ROS 2 packages. How you arrange this depends on the
  toolchain file and on ``CMAKE_PREFIX_PATH``.

Three Pythons
---------------

Python shows up in three different roles, and mixing them up is the classic
cross-build trap.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 45 30

   * - Role
     - Runs where
     - Must match
   * - colcon itself and build helpers
     - On the build host
     - The host
   * - Code generators called by CMake
     - On the build host, during the build
     - The host
   * - Python modules shipped in a package
     - On the device, later
     - The device's Python

If a build step runs a script, ask where it will run. If it runs now, it needs
a host-runnable Python. If it runs later on the device, it must match the
device.

Things to Try
---------------

#. Step to 4 and 5. A package that depends on another finds it in
   ``install/``, because colcon adds that folder to the search path.
#. Step to 7. The setup scripts are plain shell scripts. Check them for
   build-host paths before you copy ``install/`` to the device.
#. Step to 8. After ``colcon test``, ``colcon test-result --verbose`` prints
   the counts. Zero tests is not a failure, which is the trap.

Useful Flags
--------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 35 65

   * - Flag
     - What it does
   * - ``--packages-select <pkg>``
     - Build only the named packages
   * - ``--packages-up-to <pkg>``
     - Build a package and everything it depends on
   * - ``--merge-install``
     - Put every package into one ``install/`` prefix instead of one folder each
   * - ``--symlink-install``
     - Link files to the source tree. Handy for development, but do not deploy it
   * - ``--cmake-force-configure``
     - Re-run CMake's configure step even if nothing seems to have changed
   * - ``--event-handlers console_direct+``
     - Show each package's build output directly in the terminal

What This Demo Simplifies
---------------------------

* Real workspaces mix CMake C++ packages and Python packages, which build
  differently.
* Dependency lookup inside the target sysroot varies with the toolchain file.
* colcon colours its progress output and runs packages in parallel.

Where Next
------------

:doc:`yocto_sysroots_interactive` for the overview. Previous: :doc:`yocto_sysroots_loader`. Next: :doc:`yocto_sysroots_patching`.
