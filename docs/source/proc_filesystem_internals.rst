/proc: How It Works and Practical Examples
==========================================

Part of the :doc:`proc_filesystem` guide: why /proc has no real files, worked examples, writable tuning files, and /proc versus /sys.

The Magic: How /proc Actually Works
------------------------------------------

Traditional File System (Real Files)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam backgroundColor white
   actor "You" as user
   rectangle "Read file.txt" as cmd
   database "Hard Drive" as disk #lightgreen
   rectangle "File: Hello World" as file

   user -> cmd: cat file.txt
   cmd -> disk: Read from disk
   disk -> file: Data stored here
   file -> cmd: "Hello World"
   cmd -> user: Display "Hello World"

What happens:

1. You ask to read a file
2. Computer goes to hard drive
3. Reads actual data stored there
4. Shows you the data

/proc File System (Virtual Files)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam backgroundColor white
   actor "You" as user
   rectangle "Read /proc/cpuinfo" as cmd
   rectangle "Linux Kernel" as kernel #lightblue
   rectangle "CPU Hardware" as cpu #pink

   user -> cmd: cat /proc/cpuinfo
   cmd -> kernel: "Generate cpuinfo!"
   kernel -> cpu: "What's your info?"
   cpu -> kernel: "I'm an Intel i7..."
   kernel -> kernel: Format the data
   kernel -> cmd: "Here's the text!"
   cmd -> user: Display CPU info
   note right of kernel: No disk involved!\nData created instantly!

What happens:

1. You ask to read ``/proc/cpuinfo``
2. Kernel says "Let me create that file right now!"
3. Kernel asks hardware for current info
4. Kernel formats it as text
5. Kernel sends it to you
6. The file disappears after you're done!

Think of it like: a magic book where the pages write themselves when
you open it, showing you what's happening right now!

Practical Examples
------------------------

Example 1: Find Which Process Is Using a File
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Someone is using important.txt, who is it?
   lsof important.txt

   # OR look at all processes:
   ls -l /proc/*/fd/* | grep important.txt

Shows: the PID of the process using that file.

Real use case: "My disk is full, what process is writing to it?"

Example 2: Monitor a Process in Real-Time
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Watch process 1234's memory usage change
   watch -n 1 'cat /proc/1234/status | grep VmRSS'
   # VmRSS = Resident Set Size (actual RAM used)

**Analogy:** like having a heart rate monitor attached to a specific
process!

Example 3: See What Files a Process Has Open
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Process 1234 - what files does it have open?
   ls -l /proc/1234/fd/

   # Output might show:
   # 0 -> /dev/pts/0 (stdin - keyboard)
   # 1 -> /dev/pts/0 (stdout - screen)
   # 2 -> /dev/pts/0 (stderr - screen)
   # 3 -> /var/log/app.log (log file)
   # 4 -> /home/user/database.db (database)

Real use case: "I deleted a huge log file but the disk is still full."
``rm`` only removes the file's *name*. If process 1234 still has the file
open, the space is not freed until that process closes it. Such files
show as ``(deleted)`` in ``ls -l /proc/1234/fd``, and ``lsof +L1`` lists
them. Tab 4 of the visualizer below lets you see this happen.

Example 4: Check CPU Features
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Does my CPU support AVX instructions?
   grep avx /proc/cpuinfo
   # If output shows "avx", then yes!

Real use case: "Can I run this video editing software? It needs
AVX2..."

Example 5: Find the Memory Hog
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Which process is using the most memory?
   for pid in /proc/[0-9]*; do
       echo "$(cat $pid/status 2>/dev/null | grep VmRSS | awk '{print $2}') $pid"
   done | sort -rn | head -5
   # Shows top 5 memory-using processes

Real use case: "My computer is slow, who's eating all the RAM?"

Special /proc Files You Can Write To
--------------------------------------------

Most ``/proc`` files are read-only, but some you can write to for
configuration!

**/proc/sys/ -- system tuning knobs**

.. code-block:: bash

   # See all system settings
   ls -R /proc/sys/

Common ones:

.. code-block:: text

   /proc/sys/net/ipv4/ip_forward       # Enable IP forwarding
   /proc/sys/vm/swappiness             # How aggressively to swap
   /proc/sys/kernel/hostname           # System hostname

Example: enable IP forwarding (for router/NAT)

.. code-block:: bash

   # Read current value
   cat /proc/sys/net/ipv4/ip_forward
   # Output: 0 (disabled)

   # Enable it
   echo 1 > /proc/sys/net/ipv4/ip_forward
   # Now your computer can forward packets (act as router)!

**Analogy:** like settings switches on your computer's control panel.
You can flip them on/off!

/proc vs /sys -- What's the Difference?
------------------------------------------------

Both are virtual filesystems, but different purposes:

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 40 40

   * - Aspect
     - /proc
     - /sys
   * - Purpose
     - Process info + legacy system info
     - Modern hardware/driver info
   * - Organized by
     - Process ID (PID)
     - Device/driver hierarchy
   * - Introduced
     - Early Linux (1990s)
     - Linux 2.6 (2003)
   * - Structure
     - Mostly flat files
     - Tree structure

**Analogy:**

* ``/proc`` = old filing cabinet with process folders + misc system
  papers
* ``/sys`` = modern organized library with hardware catalogs

Example:

.. code-block:: text

   # /proc way (old, flat)
   /proc/cpuinfo

   # /sys way (new, organized)
   /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor

Fun Facts About /proc
---------------------------

Files Show Size 0, But Have Content!
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   ls -lh /proc/cpuinfo
   # Output: -r--r--r-- 1 root root 0 Oct  4 10:30 /proc/cpuinfo
   # Size shows 0, but...

   cat /proc/cpuinfo
   # Displays tons of CPU info!

Why? The file is generated on-the-fly when you read it. It doesn't
exist until you ask for it!

Some Files Are Write-Only
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # You can write to it but can't read it back!
   echo "Hello" > /proc/sysrq-trigger
   # (Don't actually do this -- sysrq-trigger processes each
   # character you write as its own command, and several of them
   # are destructive: e.g. it'll not just "reboot" but also
   # terminate every process and power off along the way)

Symbolic Links Point to Real Locations
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   ls -l /proc/self/cwd
   cd /home/user/documents
   ls -l /proc/self/cwd
   # Output: lrwxrwxrwx 1 user user 0 Oct 4 10:30 /proc/self/cwd -> /home/user/documents

``/proc/self`` is a magic link that always points to the process
reading it (you!).
