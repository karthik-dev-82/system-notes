The /proc Filesystem
==========================

The Big Idea
------------------

``/proc`` is **not** a real filesystem! It's a magical window into
your computer's brain. The files you see aren't stored on disk --
they're created on-the-fly by the kernel to show you what's happening
inside your computer *right now*.

**Analogy:** imagine your computer has a glass window in its
forehead. Through this window, you can see its thoughts (what
processes are running), its vital signs (CPU usage, memory), and its
memories (system configuration). That window is ``/proc``!

.. uml::

   !theme plain
   skinparam backgroundColor white
   actor "You" as user
   rectangle "/proc\n(Virtual Window)" as proc #yellow
   rectangle "Linux Kernel\n(The Brain)" as kernel #lightblue
   database "Real Disk" as disk #lightgreen

   user -> proc: cat /proc/cpuinfo
   proc -> kernel: "Hey, what's the CPU info?"
   kernel -> proc: "Here's the data!"
   proc -> user: Display CPU information
   note right of proc: NOT reading from disk!\nKernel generates data\non-the-fly!
   note left of disk: /proc files don't\nexist here!

Key points:

* Files in ``/proc`` are virtual (not on disk)
* Created on-demand when you read them
* Show live system information
* Take up 0 bytes on disk (check with ``du -sh /proc`` -- it's normal
  to see a stream of "cannot access" errors while it runs, since
  entries can disappear mid-scan as processes exit; the total at the
  end is still ``0``)

Play With It
------------------

Six tabs. Tab 1 shows a read skipping the disk. Tab 2 is a live pretend
system you can explore. Tab 3 shows load average and why it can be high
while the CPU is idle. Tab 4 shows the "deleted but still open" file.
Tab 5 flips kernel knobs and compares ``/proc`` with ``/sys``. Tab 6 is
an interview drill. All numbers and processes are invented for teaching.

.. raw:: html

   <iframe id="procViz" src="_static/proc_filesystem_visualizer.html"
           title="/proc visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('procViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'procViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/proc_filesystem_visualizer.html>`__.

Things to try:

* Tab 1: ``cat`` ``/proc/uptime`` twice and watch the disk counter stay put.
* Tab 2: read ``meminfo``, wait for a process to appear, read again.
* Tab 3: press Disk stall and watch load rise while the CPU stays idle.
* Tab 4: write, ``rm``, then look at disk space and the ``fd`` listing.
* Tab 5: send a packet before and after enabling ``ip_forward``.

What the Animation Simplifies
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

* Processes, PIDs, memory numbers and CPU details are invented.
* Load average uses a simple exponential average ticking every 5
  simulated seconds; the real kernel is more involved.
* Real ``/proc/PID`` directories have many more files than shown.
* Disk usage in tab 4 is a toy 100-unit scale.

What's Inside /proc?
--------------------------

Process Information (Numbered Directories)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every running program gets a directory named after its Process ID
(PID).

.. code-block:: text

   /proc/
   ├── 1/          # Init process (first process)
   ├── 1234/       # Process with PID 1234
   ├── 5678/       # Process with PID 5678
   └── 9999/       # Process with PID 9999

**Analogy:** like hospital rooms. Each patient (process) gets a room
number (PID), and their medical chart (process info) is on the door!

**Inside each process directory:**

.. code-block:: text

   /proc/1234/
   ├── cmdline     # The command that started this process
   ├── status      # Process status (running, sleeping, zombie)
   ├── mem         # Process memory
   ├── maps        # Memory maps
   ├── fd/         # Open file descriptors (files the process opened)
   ├── exe         # Link to the actual executable
   ├── cwd         # Current working directory
   └── environ     # Environment variables

Example:

.. code-block:: text

   # What command started process 1234?
   cat /proc/1234/cmdline
   # Output: /usr/bin/python3/home/user/script.py
   # (no space between arguments -- cmdline separates them with NUL
   # bytes, which most terminals just render as nothing)

   # What files does it have open?
   ls -l /proc/1234/fd/
   # Output: 0 -> /dev/stdin
   #         1 -> /dev/stdout
   #         2 -> /dev/stderr
   #         3 -> /home/user/data.txt

Think of it like: each process's room contains their belongings (open
files), what they're doing (status), and where they came from
(cmdline).

System-Wide Information Files
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

These files show information about the whole computer, not just one
process.

**/proc/cpuinfo -- CPU information**

.. code-block:: bash

   cat /proc/cpuinfo

Shows:

* How many CPU cores you have
* CPU speed (MHz)
* CPU model name
* CPU features (SSE, AVX, etc.)

**Analogy:** like your computer's birth certificate -- tells you what
brain it was born with!

**/proc/meminfo -- memory information**

.. code-block:: bash

   cat /proc/meminfo

Shows:

.. code-block:: text

   MemTotal:       16384000 kB  # Total RAM
   MemFree:         2048000 kB  # Free RAM
   MemAvailable:    8192000 kB  # Actually available
   Buffers:          512000 kB  # Buffer cache
   Cached:          4096000 kB  # Page cache
   SwapTotal:       8192000 kB  # Swap space
   SwapFree:        8192000 kB  # Free swap

**Analogy:** like checking your wallet. How much money (memory) do
you have total? How much is available to spend?

**/proc/uptime -- how long the system has been running**

.. code-block:: bash

   cat /proc/uptime
   # Output: 123456.78 999999.12
   # First number: seconds since boot
   # Second number: idle time, summed across every CPU core -- on a
   # multi-core system this routinely adds up to several times the
   # uptime itself, which is why it looks so much bigger here

Convert to readable:

.. code-block:: bash

   uptime
   # Output: up 1 day, 10:17

**Analogy:** like a stopwatch that started when you turned on your
computer and never stopped!

**/proc/loadavg -- system load average**

.. code-block:: bash

   cat /proc/loadavg
   # Output: 1.23 0.95 0.87 2/456 12345
   # 1.23 = load average last 1 minute
   # 0.95 = load average last 5 minutes
   # 0.87 = load average last 15 minutes
   # 2/456 = 2 running processes / 456 total processes

What's "load average"? The number of processes waiting for CPU time,
plus processes stuck in uninterruptible I/O wait (state ``D`` -- see
below). That second part is why a box can show a high load average
while CPU usage looks idle: it is not "busy," it is "blocked," most
often on slow disk or network I/O.

**Analogy:** like the line at a coffee shop:

* Load of 1.0 = one person in line (perfect!)
* Load of 5.0 = five people in line (getting busy!)
* Load of 20.0 = twenty people in line (overwhelmed!)

Rule of thumb: load should be less than or equal to the number of CPU
cores.

Network Information
~~~~~~~~~~~~~~~~~~~~~~~~

**/proc/net/dev -- network interface statistics**

.. code-block:: bash

   cat /proc/net/dev

Shows: bytes/packets sent and received on each interface, plus errors
and drops.

**Analogy:** like a post office counter tracking how many letters
were sent and received!

**/proc/net/tcp -- active TCP connections**

.. code-block:: bash

   cat /proc/net/tcp

Shows all active TCP connections (what you're connected to right
now) -- though raw, in a hex-encoded format (addresses and ports as
hex, connection state as a hex code). Tools like ``ss`` and
``netstat`` read this same file and decode it into the readable form
you're used to.

Hardware Information
~~~~~~~~~~~~~~~~~~~~~~~~~

**/proc/devices -- available device drivers**

.. code-block:: bash

   cat /proc/devices

Shows: what hardware drivers are registered (disk, network, sound,
etc.).

**/proc/interrupts -- hardware interrupts**

.. code-block:: bash

   cat /proc/interrupts

Shows: how many times each hardware device asked for CPU attention.

**Analogy:** like counting how many times your doorbell rang (disk),
phone rang (network), or alarm went off (timer)!

Summary
------------

What is ``/proc``?

* A virtual filesystem (not on disk!)
* A window into the kernel's brain
* Files generated on-demand
* Shows live system state

Why is it useful?

* Debug processes
* Monitor system health
* Tune system parameters
* Investigate hardware
* Track network activity

Key concept: ``/proc`` is a real-time dashboard for your entire
computer!

Analogy recap:

* Traditional files = books on a shelf (stored on disk)
* ``/proc`` files = a magic mirror that shows you what's happening
  right now (generated by the kernel)

**Remember:** almost everything in ``/proc`` is read-only and
informational. The few writable files in ``/proc/sys/`` are for
system tuning -- be careful with those!

**Final tip:** when debugging Linux problems, ``/proc`` is your best
friend. It shows you exactly what's happening inside your system,
right now, in real-time!

The Parts
------------

* :doc:`proc_filesystem_internals`: why /proc has no real files, worked examples, writable tuning files, and /proc versus /sys.
* :doc:`proc_filesystem_troubleshooting`: diagnosing problems with /proc, and a table of the common files.

.. toctree::
   :maxdepth: 1
   :hidden:

   proc_filesystem_internals
   proc_filesystem_troubleshooting

See Also
-------------

* :doc:`process_memory_layout_interactive`: what the memory maps files describe
* :doc:`system_monitoring_commands`: tools that read /proc for you
