Cross-Building with a Yocto SDK
===============================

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
