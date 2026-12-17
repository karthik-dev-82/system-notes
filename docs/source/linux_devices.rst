Complete Guide to Linux Devices
===================================

The Big Picture
--------------------

In Linux, everything is a file. Hardware devices appear as special files
you can read from or write to. Think of it like having magic mailboxes
where you drop messages to talk to hardware.

Main Device Categories
---------------------------

1. Block Devices (Storage)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What:** handle data in fixed-size chunks (blocks) with random access.

**Analogy:** like a bookshelf -- grab any book directly without going
through others first.

**Examples:** hard drives, SSDs, USB flash drives, SD cards, CD/DVD
drives

In Linux:

.. code-block:: text

   /dev/sda      # First hard drive
   /dev/sda1     # First partition
   /dev/nvme0n1  # NVMe SSD
   /dev/mmcblk0  # SD card

Commands:

.. code-block:: bash

   lsblk                        # List all block devices
   mount /dev/sda1 /mnt/usb     # Mount drive
   mkfs.ext4 /dev/sdb1          # Format drive

2. Character Devices (Streaming)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What:** handle data one character/byte at a time, sequentially.

**Analogy:** like a water hose -- data flows in order, can't skip ahead.

**Examples:** serial ports, mice, keyboards, audio devices, webcams

In Linux:

.. code-block:: text

   /dev/ttyS0          # Physical serial port
   /dev/ttyUSB0        # USB-to-serial adapter
   /dev/ttyACM0        # Arduino (CDC-ACM protocol)
   /dev/input/mouse0   # Mouse
   /dev/video0         # Webcam
   /dev/snd/pcmC0D0p   # Sound card

Commands:

.. code-block:: bash

   cat /dev/ttyUSB0              # Read serial data
   echo "LED ON" > /dev/ttyACM0  # Send to Arduino
   head -c 10 /dev/random        # Get random bytes

3. Network Devices (Special Case)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What:** handle network communication. Don't appear in ``/dev/``!

**Analogy:** like a post office -- sends/receives data packets.

**Examples:** Ethernet cards, WiFi adapters, Bluetooth, VPN interfaces

In Linux:

.. code-block:: text

   eth0, wlan0          # Old naming style
   enp3s0, wlp2s0       # New predictable naming
   lo                   # Loopback (localhost)
   docker0              # Virtual network

.. seealso::
   See :doc:`network_interfaces` for a deep dive on interfaces
   specifically, and :ref:`decoding-interface-names` for what
   ``enp3s0``/``wlp2s0`` actually encode.

Commands:

.. code-block:: bash

   ip link show                              # List interfaces
   ip addr add 192.168.1.100/24 dev eth0     # Assign IP
   ifconfig                                  # Old way to list

4. Terminal Devices (TTY)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. seealso::
   See :doc:`tty_sessions_interactive` for a hands-on version of this
   section -- open GUI terminals and SSH sessions and watch them share
   one ``/dev/pts/N`` pool, switch virtual consoles without logging
   anyone out, and see exactly what ``who`` is showing you.

**What:** let humans interact with the computer through text.

**Analogy:** a two-way walkie-talkie between you and Linux.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 20 30 30

   * - Type
     - Device Path
     - What It Is
     - How to Access
   * - Virtual Consoles
     - ``/dev/tty1`` to ``/dev/tty6``
     - Full-screen text terminals provided by the Linux kernel
     - Press ``Ctrl+Alt+F1`` -- ``F6``
   * - Pseudo-Terminals (PTY)
     - ``/dev/pts/0``, ``/dev/pts/1``, etc.
     - Terminal emulator windows in GUI or SSH sessions
     - Open terminal app or SSH in
   * - Physical Serial Terminals
     - ``/dev/ttyS0``, ``/dev/ttyS1``
     - Real hardware serial ports for remote login
     - Connect serial cable

Commands:

.. code-block:: bash

   tty                    # See which terminal you're using
   who                    # List all logged-in users and their terminals
   w                      # More detailed view (shows what users are doing)
   echo "Hi" > /dev/pts/1 # Send message to another user's terminal

5. Pseudo/Virtual Devices
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What:** virtual devices created by the kernel, no physical hardware.

Important ones:

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 35 50

   * - Device
     - Purpose
     - Example Usage
   * - ``/dev/null``
     - Black hole -- discards everything
     - ``command 2> /dev/null``
   * - ``/dev/zero``
     - Infinite zeros
     - ``dd if=/dev/zero of=file bs=1M count=100``
   * - ``/dev/random``
     - Random numbers, same CSPRNG as ``/dev/urandom`` on Linux 5.6+
     - ``head -c 32 /dev/random``
   * - ``/dev/urandom``
     - Pseudo-random, never blocks
     - ``head -c 32 /dev/urandom | base64``
   * - ``/dev/full``
     - Always reports "disk full"
     - Test error handling
   * - ``/dev/loop0``
     - Mount files as devices
     - ``mount -o loop file.iso /mnt``

On Linux 5.6+ (2020 onward -- every current mainstream distro),
``/dev/random`` and ``/dev/urandom`` are both backed by the same
CSPRNG and behave almost identically once it's initialized (a brief
moment during early boot). There's rarely a reason to prefer one over
the other on a modern system; ``/dev/urandom`` remains the safe
default choice either way.

Device Type Comparison Table
---------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 25 15 15 30

   * - Type
     - Access
     - Appears in ``/dev/``
     - Speed
     - Examples
   * - Block
     - Random, by blocks
     - Yes
     - Fast
     - Hard drives, USB drives
   * - Character
     - Sequential, byte stream
     - Yes
     - Varies
     - Serial, mouse, audio, video
   * - Network
     - Packet-based
     - No
     - Fast
     - ``eth0``, ``wlan0``, WiFi
   * - Terminal
     - Text I/O
     - Yes
     - Fast
     - ``/dev/pts/0``, SSH sessions
   * - Pseudo
     - Virtual/special
     - Yes
     - N/A
     - ``/dev/null``, ``/dev/zero``

Key Takeaways
-----------------

* **Block devices** = storage with random access (hard drives, USB
  sticks, SD cards)
* **Character devices** = sequential streaming data (serial ports, mice,
  keyboards, audio, video)
* **Network devices** = special case -- no ``/dev/`` files, managed
  differently
* **Terminal devices** = your conversation window with Linux

  * PTY (``/dev/pts/*``) = modern terminal emulators and SSH
  * Virtual console (``/dev/tty1``-``6``) = full-screen text terminals
    (``Ctrl+Alt+F1``-``6``)
  * Serial terminal (``/dev/ttyS0``) = physical serial cable connections

* **Pseudo devices** = virtual helpers (``/dev/null``, ``/dev/zero``,
  ``/dev/random``)
* **USB is a transport layer** -- devices on top use different
  protocols/classes (serial, storage, video, etc.), or vendor-specific
  chips when there's no standard class for the job
* **Layers matter:** write to the protocol layer (like ``/dev/ttyACM0``
  or ``/dev/sdb1``), not raw USB
* **Everything is a file** in Linux -- even hardware

Quick Reference: When Do I See What?
-------------------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 35 35 30

   * - Situation
     - Device You'll See
     - Type
   * - Open terminal in GUI
     - ``/dev/pts/0``, ``/dev/pts/1``, etc.
     - Pseudo-terminal
   * - SSH into remote machine
     - ``/dev/pts/0``, ``/dev/pts/1``, etc.
     - Pseudo-terminal
   * - Press ``Ctrl+Alt+F1``-``F6``
     - ``/dev/tty1`` through ``/dev/tty6``
     - Virtual console
   * - Connect via serial cable
     - ``/dev/ttyS0``
     - Physical serial terminal
   * - Connect Arduino/device
     - ``/dev/ttyACM0`` or ``/dev/ttyUSB0``
     - USB serial adapter
   * - Connect USB hard drive
     - ``/dev/sdb``, ``/dev/sdb1``, etc.
     - USB block device

The Parts
------------

* :doc:`linux_devices_usb`: how USB devices are layered, and a worked Arduino example.
* :doc:`linux_devices_identify`: input, audio and video devices, how to identify a device type, and common terminal questions.

.. toctree::
   :maxdepth: 1
   :hidden:

   linux_devices_usb
   linux_devices_identify
