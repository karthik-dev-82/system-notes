Four Roots, One Machine
=======================

A **root** is a folder that some program treats as ``/``. During a
cross-build, three roots live on the same build host, and a fourth lives on
the device. Most confusing errors come from a tool looking in the wrong one.

Play With It
--------------

.. raw:: html

   <iframe id="yoRoots" src="_static/yocto_sysroots_visualizer.html#tab=2&solo=1"
           title="Four roots map"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('yoRoots');
     if (f && e.source === f.contentWindow && e.data && e.data.yoctoVizHeight) {
       f.style.height = (e.data.yoctoVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/yocto_sysroots_visualizer.html#tab=2>`__.

The Two Sysroots
------------------

* The **native sysroot** holds programs that *run* on the build host: the
  cross compiler, linker, CMake, Python. In a standard Yocto SDK these are
  built as "nativesdk" packages, so the SDK works even if your host's own
  libraries differ.
* The **target sysroot** holds files that *belong to* the device: headers,
  libraries, and for ROS 2 the base packages. It is a copy of the device
  image's contents.

So a patched library goes into the **target** sysroot. Never the native one.

The analogy: the target sysroot is a life-size model of the customer's house
in your workshop; the native sysroot is your toolbox adapted for their plug
type; the real root is the customer's actual house. If the model is out of
date, furniture that fit in the workshop can still fail on delivery.

Things to Try
---------------

#. Pick "libfoo.so when linking" and then "…when the program runs on the
   device". The first is in the target sysroot; the second is in the real
   root. A library you patched in the first place does not appear in the
   second unless the device gets it too.
#. Pick the two Python entries. One runs on the host as part of the build;
   the other must match the device.
#. Pick "ROS 2 base packages". Cross-builds need the device's copies of
   dependencies, and CMake must be told where they are.

Two Things That Surprise People
---------------------------------

**The CPU level.** SDK names often contain a CPU feature level, such as
``x86-64-v3``, which requires newer instructions (AVX2 and similar). That is
what lets some test binaries run directly on a build host of the same family.
On a different architecture, such as ARM, you would need an emulator.

**The C library version.** A binary linked against the target's C library can
fail on a host whose C library is older, with an error naming a missing
``GLIBC_x.y`` symbol version. Running target binaries on the host is a
convenience that works only when the two are compatible.

What This Demo Simplifies
---------------------------

* Real SDK folder names vary with the distro and machine. The placeholders
  stand for whatever yours are.
* Which Python comes first on ``PATH`` depends on how the SDK script sets it
  up. Check with ``which python3``.

Where Next
------------

:doc:`yocto_sysroots_interactive` for the overview. Previous: :doc:`yocto_sysroots_interactive`. Next: :doc:`yocto_sysroots_loader`.
