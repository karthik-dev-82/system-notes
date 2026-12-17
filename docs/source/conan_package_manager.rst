Conan Package Manager Guide
=============================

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

The Parts
------------

* :doc:`conan_settings_generators`: why binaries are made to measure, and what generators produce.
* :doc:`conan_conanfile`: the conanfile structure, key sections, essential commands, a worked project, tips and common patterns.

.. toctree::
   :maxdepth: 1
   :hidden:

   conan_settings_generators
   conan_conanfile
