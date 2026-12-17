colcon in a Cross-Build
=======================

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
