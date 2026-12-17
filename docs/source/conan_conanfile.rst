Conan: The Conanfile in Practice
================================

Part of the :doc:`conan_package_manager` guide: the conanfile structure, key sections, essential commands, a worked project, tips and common patterns.

Conanfile Structure Explained
------------------------------------

Option 1: Simple conanfile.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   # === WHAT YOU NEED (Dependencies) ===
   [requires]
   boost/1.82.0        # Need Boost library, version 1.82.0
   openssl/3.0.5       # Need OpenSSL for encryption
   zlib/1.2.13         # Need zlib for compression

   # === HOW TO PACKAGE IT ===
   [generators]
   CMakeToolchain # Writes a toolchain file CMake reads automatically
   CMakeDeps      # Writes find_package() config files for each dependency

   # === SPECIAL SETTINGS ===
   [options]
   boost/*:shared=True    # Want Boost as shared library (.dll/.so)
   openssl/*:shared=False # Want OpenSSL as static library (.lib/.a)

   # === WHERE FILES GO ===
   [layout]
   cmake_layout   # Predefined folder layout for CMake projects

Option 2: Python conanfile.py (more power!)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: python

   from conan import ConanFile

   class MyProjectConan(ConanFile):
       # === BASIC INFO ===
       name = "MyGame"                     # Your project name
       version = "1.0"                     # Your version
       settings = "os", "compiler", "arch" # What affects the build

       # === WHAT YOU NEED ===
       requires = [
           "sdl/2.0.20",        # Graphics library
           "openal/1.22.2",     # Sound library
           "bullet3/3.24",      # Physics library
       ]

       # === BUILD SETTINGS ===
       default_options = {
           "sdl/*:shared": True,    # SDL as shared library
           "bullet3/*:shared": False, # Bullet as static library
       }

       # === HOW TO BUILD ===
       generators = "CMakeToolchain", "CMakeDeps"  # Modern CMake integration

.. note::

   This guide targets **Conan 2.x**, the current major version. If
   you run into a tutorial or an older codebase using ``from conans
   import ConanFile`` (plural) or generators named ``cmake``,
   ``cmake_find_package``, or ``cmake_find_package_multi``, that's
   Conan 1.x -- those generator names were removed in 2.x in favor of
   ``CMakeToolchain``/``CMakeDeps``, shown throughout this page. Check
   ``conan --version`` if you're not sure which one a project expects.

   Also note: Conan 2's ``conanfile.txt`` has no ``[imports]`` section.
   Its sections are ``[requires]``, ``[tool_requires]``,
   ``[test_requires]``, ``[generators]``, ``[options]`` and ``[layout]``.
   Old tutorials that copy DLLs with ``[imports]`` are Conan 1.x; in
   Conan 2 that file copying is done in a recipe's ``generate()``
   method. Options are written ``package/*:option=value``, and the Conan
   docs recommend setting option values in profile files rather than
   ``conanfile.txt``.

Key Sections Breakdown
------------------------------

``[requires]`` -- Your Shopping List
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Lists all the libraries you need with exact versions:
``library_name/version``. Think of it as "I need this exact LEGO set
number."

``[generators]`` -- The Translator
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Tells Conan how to explain the libraries to your build system --
``CMakeToolchain``/``CMakeDeps`` for CMake projects,
``MSBuildToolchain``/``MSBuildDeps`` for Visual Studio,
``AutotoolsToolchain``/``AutotoolsDeps`` for Make-based/Autotools
projects.

``[options]`` -- Customization
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Fine-tune how libraries are built: ``shared=True/False`` for dynamic
(``.dll``/``.so``) vs. static (``.lib``/``.a``), ``with_ssl=True/False``
to include SSL support or not.

``[layout]`` -- Folder Layout
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Picks a predefined folder layout by name (``cmake_layout`` or
``vs_layout``) so generated files land in a predictable place.

Essential Conan Commands
------------------------------

.. code-block:: bash

   # Install all dependencies from conanfile
   conan install .

   # Build from source any package whose prebuilt binary is missing
   conan install . --build=missing

   # Search for available packages on a remote
   conan search boost -r=conancenter

   # Show the dependency graph for a package
   conan graph info .

   # Create your own package (name/version come from the recipe)
   conan create .

   # Upload a package to a remote (requires an explicit remote and confirmation)
   conan upload mypackage/1.0 -r=myremote --confirm

Real-World Example: Game Project
------------------------------------------

.. code-block:: ini

   [requires]
   # Graphics & Window
   sdl/2.26.5
   glew/2.2.0
   # Audio
   openal/1.22.2
   # Physics
   box2d/2.4.1
   # Networking
   libcurl/8.2.1
   # Compression
   zlib/1.3

   [generators]
   CMakeToolchain
   CMakeDeps

   [options]
   sdl/*:shared=True
   libcurl/*:with_ssl=True
   libcurl/*:with_zlib=True

Why Each Part Matters
------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 35 45

   * - Section
     - Purpose
     - Without it
   * - ``requires``
     - Lists dependencies
     - You'd manually download each library
   * - ``generators``
     - Build system integration
     - You'd manually configure build paths
   * - ``options``
     - Customizes libraries
     - You'd get default settings (might not work)
   * - ``layout``
     - Predefined folder layout
     - You'd choose and manage the folder structure yourself

Tips for Success
----------------------

* **Start simple** -- use ``conanfile.txt`` first, upgrade to ``.py``
  when needed
* **Lock versions** -- always specify exact versions (``1.82.0``, not
  just ``1.82``)
* **Use** ``--build=missing`` -- builds packages if pre-built ones
  don't exist
* **Check Conan Center** -- most popular libraries are already there
* **Test locally** -- run ``conan install .`` before pushing code

Common Patterns
----------------------

For a Modern C++ Project
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   [requires]
   fmt/10.1.0            # Better string formatting
   spdlog/1.12.0         # Fast logging
   catch2/3.4.0          # Testing framework
   nlohmann_json/3.11.2  # JSON handling

   [generators]
   CMakeToolchain
   CMakeDeps

For a Game Project
~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   [requires]
   sfml/2.6.0        # Simple multimedia library
   imgui/1.89.8      # Immediate mode GUI
   bullet3/3.24      # Physics
   lua/5.4.6         # Scripting

   [generators]
   CMakeToolchain
   CMakeDeps

For a Network Application
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: ini

   [requires]
   boost/1.82.0
   openssl/3.1.2
   libcurl/8.2.1
   protobuf/3.21.12

   [generators]
   CMakeToolchain
   CMakeDeps
