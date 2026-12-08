Cross-Building with a Yocto SDK: Play With It
=============================================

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

You write code on a laptop, but it has to run on a different machine: a
robot controller, a gateway, an embedded board. That is **cross-building**.
The trouble is that the build happens on one machine while the files it
needs (headers, libraries) belong to the other. Yocto gives you a tidy way
to carry those files with you.

The analogy: you are furnishing a customer's house, but you only have
your workshop. Yocto hands you two things. A **toolbox** that works in your
workshop (the compiler), and a **life-size model of the customer's house**
built inside it (the target files). You test-fit furniture against the model.
The real house is somewhere else, and it can still differ from the model.

This page uses placeholders (``<sdk>``, ``<machine>``, ``<distro>``,
``libfoo``) so it applies to any Yocto SDK. Nothing here is specific to one
company or product.

Terms Used Here
-----------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 48 32

   * - Term
     - What it is
     - Everyday picture
   * - **Yocto Project**
     - A set of tools and metadata for building custom embedded Linux systems.
     - A factory kit for making your own operating system
   * - **OpenEmbedded**
     - The build framework and metadata that Yocto is based on.
     - The engine design the factory kit is built from
   * - **BitBake**
     - The engine that runs the builds.
     - The factory foreman who follows the recipes
   * - **Recipe**
     - A file that describes how to build one piece of software.
     - One recipe card in a cookbook
   * - **SDK**
     - A package of cross tools and target files made from an image.
     - A take-home workshop kit
   * - **Sysroot**
     - A folder that is used as the root ``/`` for some purpose.
     - A model house of the target's filesystem
   * - **colcon**
     - ROS 2's standard build tool. (I don't know what the name stands for.)
     - A site manager who builds each package in the right order
   * - **CMake**
     - The build-file generator that colcon calls for each C++ package.
     - The blueprint writer each builder asks for instructions

Standard, Shortcut or Your Choice?
------------------------------------

Not everything on these pages is "the Yocto way". Here is the honest split.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 24 46 30

   * - What
     - Why
     - Status
   * - Producing an SDK from an image with BitBake, then sourcing its
       ``environment-setup`` script
     - This is the documented way to get a cross compiler and a matching
       target sysroot
     - **Standard Yocto**
   * - Two sysroots, native and target, and the ``OECORE_NATIVE_SYSROOT`` and
       ``OECORE_TARGET_SYSROOT`` variables
     - How standard Yocto SDKs are laid out
     - **Standard Yocto**
   * - A CMake toolchain file shipped in the SDK, and ``--sysroot`` for the
       compiler
     - The usual way to cross-build CMake projects against the SDK
     - **Standard Yocto**
   * - Using colcon with the SDK for day-to-day development builds
     - Common and convenient. The Yocto-native route for shipping ROS 2 is
       the community ROS layer, which builds ROS packages as BitBake recipes
       inside the image
     - **A common choice**, not the only one
   * - Linking test binaries to the target sysroot with ``BUILD_RPATH``
     - A project decision that lets tests run on the build host
     - **A project choice**
   * - Copying a rebuilt ``.so`` into the target sysroot
     - Fast for local experiments, but it edits the SDK, only on your
       machine, and a new SDK overwrites it. The standard route is to change
       the recipe and rebuild the image and SDK. The extensible SDK also has
       ``devtool`` for this
     - **A shortcut**, not standard

.. warning::

   The colcon-on-SDK flow here is built from general knowledge of how SDKs
   and colcon work. I have not run it against a real SDK in this session.
   Details such as how colcon finds ROS 2 packages inside the target sysroot
   depend on your toolchain file, so check them on your own setup.

What Yocto Gives You
----------------------

.. code-block:: text

   recipes in layers  --BitBake-->  image (the device's root filesystem)
                                         |
                          populate_sdk   |   (builds an SDK from the image)
                                         v
              SDK installer: native sysroot  +  target sysroot  +  env script

The device's image and the SDK come from the **same recipes**. That is the
point: the target sysroot is a copy of what the device actually contains, so
headers and libraries match. If the model house is built from the same plans
as the real house, furniture fits.

Play With It: The Layers
--------------------------

When you type one command, several layers pass the job down. Pick
``colcon build`` or ``colcon test`` and step through them.

.. raw:: html

   <iframe id="yoLayers" src="_static/yocto_sysroots_visualizer.html#tab=1&solo=1"
           title="The build layers"
           style="width:100%; height:620px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('yoLayers');
     if (f && e.source === f.contentWindow && e.data && e.data.yoctoVizHeight) {
       f.style.height = (e.data.yoctoVizHeight + 2) + 'px';
     }
   });
   </script>

The demo reads best wide;
`open it in a full window <_static/yocto_sysroots_visualizer.html#tab=1>`__.

The Parts
------------

Each part has its own page with its own demo.

* :doc:`yocto_sysroots_roots`: Four roots, one machine: where each file is really looked for.
* :doc:`yocto_sysroots_loader`: How the dynamic loader finds a library, and why RPATH and RUNPATH differ.
* :doc:`yocto_sysroots_colcon`: What colcon does in a cross-build, step by step.
* :doc:`yocto_sysroots_patching`: Trying a library fix locally, the shortcut and its limits.
* :doc:`yocto_sysroots_tests_glossary`: Tests that look green but ran nothing, plus a glossary.

.. toctree::
   :maxdepth: 1
   :hidden:

   yocto_sysroots_roots
   yocto_sysroots_loader
   yocto_sysroots_colcon
   yocto_sysroots_patching
   yocto_sysroots_tests_glossary

Remember
------------

#. Cross-building needs two sets of files: tools that run on your machine, and
   files that belong to the device.
#. The SDK keeps them apart as the **native** and **target** sysroots.
#. The device image and the SDK come from the same recipes, so they match.
#. The loader on the machine that *runs* the program decides which library
   it gets, not the compiler that built it.
#. Quick local patches are a shortcut. The lasting fix is a recipe change.

See Also
------------

:doc:`ros1_vs_ros2_interactive` for the two ROS generations. ROS 1's older
build tool, catkin, plays the role that colcon plays in ROS 2.
:doc:`docker_dev_environment` for containers as a build environment.
