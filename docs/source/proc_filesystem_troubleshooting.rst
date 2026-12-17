/proc: Troubleshooting and Quick Reference
==========================================

Part of the :doc:`proc_filesystem` guide: diagnosing problems with /proc, and a table of the common files.

Troubleshooting with /proc
----------------------------------

Problem: "Process is stuck, can't kill it!"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Check the process state:

.. code-block:: bash

   cat /proc/PID/status | grep State
   # D = Uninterruptible sleep (waiting for I/O - usually disk)
   # Z = Zombie (dead but parent didn't clean up)
   # R = Running
   # S = Sleeping (interruptible)

If state = ``D``: the process is waiting for disk/hardware. Usually
means a hardware problem!

If state = ``Z``: the process is a zombie. Kill its parent process to
clean it up.

Problem: "System feels slow"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Check load average:

.. code-block:: bash

   cat /proc/loadavg
   # If the first number is much bigger than your CPU count,
   # the system is overloaded!

Check memory pressure:

.. code-block:: bash

   cat /proc/meminfo | grep -E "MemAvailable|SwapFree"
   # If MemAvailable is low and SwapFree is decreasing,
   # you're running out of RAM!

Problem: "Is this process still doing anything?"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Check CPU time:

.. code-block:: bash

   cat /proc/PID/stat | awk '{print "User CPU: "$14" System CPU: "$15}'
   # Wait a few seconds, check again
   # If numbers don't change, process is idle!

Common /proc Files Quick Reference
------------------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 35 40

   * - File
     - What It Shows
     - Use Case
   * - ``/proc/PID/cmdline``
     - Command that started process
     - "What program is this?"
   * - ``/proc/PID/status``
     - Process state, memory, etc.
     - "Why is it stuck?"
   * - ``/proc/PID/fd/``
     - Open files
     - "What's it accessing?"
   * - ``/proc/cpuinfo``
     - CPU information
     - "What CPU do I have?"
   * - ``/proc/meminfo``
     - Memory statistics
     - "How much RAM is free?"
   * - ``/proc/uptime``
     - System uptime
     - "How long has it been running?"
   * - ``/proc/loadavg``
     - System load
     - "Is my system overloaded?"
   * - ``/proc/net/dev``
     - Network statistics
     - "How much data transferred?"
   * - ``/proc/mounts``
     - Mounted filesystems
     - "What's mounted where?"
   * - ``/proc/version``
     - Kernel version
     - "What Linux version?"
