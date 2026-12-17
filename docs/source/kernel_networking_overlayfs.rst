.. _overlayfs-internals:

Kernel Networking: OverlayFS Internals
======================================

Part of the :doc:`kernel_networking_docker_internals` guide: the layered filesystem behind container images: directory roles, reads, and copy-up writes.

7. OverlayFS Internals -- The Tracing Paper Trick
------------------------------------------------------

**Big idea:** OverlayFS lets you stack filesystems so a process sees a
merged view, but writes only land on the top layer. The lower layers
stay read-only and shareable between containers.

The 4 Directory Roles
~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 30 55

   * - Role
     - What it is
     - Analogy
   * - ``lowerdir``
     - Read-only base layers
     - Pages of a printed book
   * - ``upperdir``
     - Writable layer
     - Tracing paper on top
   * - ``workdir``
     - Kernel scratch space
     - Pencil/eraser the kernel uses
   * - ``merged``
     - What the container sees
     - The combined view through tracing paper

.. uml::

   !theme plain
   rectangle "Merged View\n(what container sees)" as Merged #GreenYellow
   rectangle "upperdir\n(writable layer)" as Upper #LightGreen
   rectangle "lowerdir 2\n(app layer, read-only)" as L2 #LightBlue
   rectangle "lowerdir 1\n(OS base, read-only)" as L1 #LightBlue
   rectangle "workdir\n(kernel scratch)" as Work #LightSalmon
   Merged --> Upper : writes go here
   Merged ..> L2 : reads fall through
   Merged ..> L1 : reads fall through
   Upper ..> Work : kernel uses\nfor atomic ops
   note right of Upper
     All new files
     All modifications
     All deletions (whiteouts)
   end note
   note right of L1
     Shared between
     many containers
     Never modified
   end note

How a Read Works
~~~~~~~~~~~~~~~~~~~~

Container asks: "Give me ``/etc/hosts``"

Kernel searches top-down:

1. Look in ``upperdir/etc/hosts`` → not there
2. Look in ``lowerdir2/etc/hosts`` → not there
3. Look in ``lowerdir1/etc/hosts`` → found! return it

First match wins. Think of it like flipping through transparent sheets
-- the topmost visible mark is what you see.

How a Write Works -- Copy-Up
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

This is the magic. When the container modifies a file that lives in a
lower layer:

.. uml::

   !theme plain
   skinparam defaultFontSize 12
   start
   :Container writes to /etc/hosts;
   if (File in upperdir?) then (yes)
     :Write directly to upperdir;<<#LightGreen>>
   else (no)
     :Find file in lowerdir;<<#LightSalmon>>
     :Copy entire file to upperdir;<<#LightSalmon>>
     :This is "copy-up";<<#LightSalmon>>
     :Apply write to upper copy;<<#LightGreen>>
   endif
   :Lower layer untouched;
   stop

**Important consequence:** writing one byte to a huge file copies the
entire file up first. This is why databases inside containers should
use volumes (bypass OverlayFS entirely).

How a Delete Works -- Whiteouts
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

You can't actually delete a file from a read-only lower layer. So
OverlayFS uses a clever trick: whiteouts.

A whiteout is a special character device with major/minor ``0/0``
placed in the ``upperdir`` at the path of the "deleted" file. The
kernel sees it and pretends the file doesn't exist anymore.

**Analogy:** you can't tear a page out of the book underneath. But you
can put a black sticker on the tracing paper where that page would show
through.

For deleted directories, OverlayFS sets an extended attribute
``trusted.overlay.opaque="y"`` on the directory in ``upperdir`` --
meaning "don't show me anything from lower layers for this dir."

A Real Docker Example
~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Find an overlay mount
   mount | grep overlay

You'll see something like:

.. code-block:: text

   overlay on /var/lib/docker/overlay2/abc123/merged type overlay
   (rw,lowerdir=L1:L2:L3,upperdir=U,workdir=W)

Inside ``/var/lib/docker/overlay2/``:

* Each layer is a directory with a hash name
* ``diff/`` holds that layer's actual files
* ``link`` is a short symlink name
* ``lower`` is a file listing parent layers

.. uml::

   !theme plain
   rectangle "Image: nginx" as Img #LightBlue
   rectangle "Layer 1: ubuntu base\n(shared by many images)" as L1 #LightBlue
   rectangle "Layer 2: nginx install" as L2 #LightBlue
   rectangle "Layer 3: config files" as L3 #LightBlue
   rectangle "Container 1 upperdir" as C1 #LightGreen
   rectangle "Container 2 upperdir" as C2 #LightGreen
   Img --> L1
   L1 --> L2
   L2 --> L3
   L3 --> C1
   L3 --> C2
   note right of L1
     Read-only
     ONE copy on disk
     Saves huge space
   end note
   note right of C1
     Only this container's
     changes live here
   end note

**Why this is brilliant:** 100 containers from the same image share the
same lower layers on disk. Only their tiny upper layers differ. Massive
disk savings.

Quick Commands to Explore
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # See overlay mounts
   findmnt -t overlay

   # Inspect a Docker container's layers
   docker inspect <container> | grep -A5 GraphDriver

   # Check disk usage of containers vs images
   docker system df -v
