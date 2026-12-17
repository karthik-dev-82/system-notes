How the Loader Finds Libraries
==============================

Linking does not copy ``libfoo.so`` into your program. It writes a note:
``NEEDED: libfoo.so``. When the program starts, the **dynamic loader**
(``ld.so``) reads that note and searches a list of folders. The analogy: the
note is a shopping list, and the loader is the shopper who decides which
shop to visit first.

Play With It
--------------

The simulation runs a test binary **on the build host**, so the host's loader
is the one searching.

.. raw:: html

   <iframe id="yoLoader" src="_static/yocto_sysroots_visualizer.html#tab=3&solo=1"
           title="Loader search order"
           style="width:100%; height:720px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('yoLoader');
     if (f && e.source === f.contentWindow && e.data && e.data.yoctoVizHeight) {
       f.style.height = (e.data.yoctoVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/yocto_sysroots_visualizer.html#tab=3>`__.

The Search Order
------------------

The loader looks, in this order:

#. ``DT_RPATH`` (the old path tag), unless a ``DT_RUNPATH`` is also present.
#. ``LD_LIBRARY_PATH``.
#. ``DT_RUNPATH`` (the new path tag).
#. The loader cache (``/etc/ld.so.cache``).
#. The default folders, such as ``/lib`` and ``/usr/lib``.

Two details matter:

* **RPATH beats ``LD_LIBRARY_PATH``; RUNPATH loses to it.** A stray
  environment variable can therefore override a RUNPATH but not an RPATH.
* **RPATH also applies to libraries that your libraries load.** RUNPATH only
  applies to the binary's own direct dependencies.

Many modern linkers emit RUNPATH by default. ``-Wl,--disable-new-dtags``
asks for the old RPATH instead. CMake's ``BUILD_RPATH`` property puts paths
into the binaries in your build folder, and CMake replaces it with the
install RPATH when the target is installed, so a sysroot path does not ship
to the device.

Things to Try
---------------

#. Keep the defaults. The loader finds the target sysroot copy.
#. Set ``BUILD_RPATH`` to "Not set", with the host copy present. It still
   runs, using the **host's** library. It works, but it is the wrong
   library, and nothing tells you.
#. Remove the host copy too. Now you get the familiar "cannot open shared
   object file" error.
#. Put an old library in ``LD_LIBRARY_PATH``. With RPATH the sysroot still
   wins. Switch to RUNPATH and the stale copy wins.

Tips
------------

* ``ldd`` uses the host's loader and does not search the sysroot, so for
  cross-built files read the tags with ``readelf -d <file>`` instead.
* Some SDK toolchains also set the program's *interpreter* (the loader path
  stored in the file) so the target's C library is used. Look for
  ``--dynamic-linker`` in the link flags if you suspect this.

What This Demo Simplifies
---------------------------

* The loader also checks capabilities, hardware-specific folders and
  ``$ORIGIN`` expansions. They are left out.
* Only one library is searched for; real programs have many.

Where Next
------------

:doc:`yocto_sysroots_interactive` for the overview. Previous: :doc:`yocto_sysroots_roots`. Next: :doc:`yocto_sysroots_colcon`.
