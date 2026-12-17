Conan: Settings and Generators
==============================

Part of the :doc:`conan_package_manager` guide: why binaries are made to measure, and what generators produce.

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
   :Compute package_id from your settings and options; <<#LightBlue>>
   if (matching prebuilt binary exists?) then (yes)
     :Download it, fast; <<#LightGreen>>
   else (no)
     if (using build equals missing?) then (yes)
       :Build from source, slow; <<#LightSalmon>>
       :Store the new binary in cache; <<#LightGreen>>
     else (no)
       :Stop with a missing binary error; <<#LightSalmon>>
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
