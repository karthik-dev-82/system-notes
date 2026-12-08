Four Roots, One Machine: Play With It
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
