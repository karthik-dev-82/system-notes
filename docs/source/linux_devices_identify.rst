Linux Devices: Input, Identifying and Terminals
===============================================

Part of the :doc:`linux_devices` guide: input, audio and video devices, how to identify a device type, and common terminal questions.

Input, Audio & Video Devices
---------------------------------

Input Devices
~~~~~~~~~~~~~~~~

.. code-block:: text

   /dev/input/event0   # Generic input events
   /dev/input/mouse0   # Mouse
   /dev/input/js0      # Joystick

Commands:

.. code-block:: bash

   cat /proc/bus/input/devices  # List input devices
   evtest /dev/input/event0     # Monitor events

Audio Devices
~~~~~~~~~~~~~~~~

.. code-block:: text

   /dev/snd/pcmC0D0p   # Playback (speakers)
   /dev/snd/pcmC0D0c   # Capture (microphone)

Commands:

.. code-block:: bash

   aplay -l                         # List sound cards
   aplay music.wav                  # Play audio
   arecord -d 10 -f cd output.wav   # Record 10 seconds

Video Devices
~~~~~~~~~~~~~~~~

.. code-block:: text

   /dev/video0   # First webcam
   /dev/fb0      # Framebuffer (screen)

Commands:

.. code-block:: bash

   v4l2-ctl --list-devices                    # List cameras
   ffmpeg -i /dev/video0 -frames:v 1 photo.jpg  # Capture photo

Identifying Device Types
-----------------------------

.. code-block:: bash

   # Check device type (b=block, c=character)
   ls -l /dev/sda
   # brw-rw---- = block device

   ls -l /dev/ttyS0
   # crw-rw---- = character device

   # List by type
   ls -l /dev/ | grep "^b"  # All block devices
   ls -l /dev/ | grep "^c"  # All character devices

   # See what's using a device
   lsof /dev/video0

   # Monitor device plug/unplug events
   udevadm monitor

Understanding Your Terminal Questions
-------------------------------------------

Q1: Why do I see /dev/pts/2 in a GUI terminal?
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Answer:** you're using a pseudo-terminal (PTY), not a physical serial
port!

Pseudo-terminals (``/dev/pts/*``) are created when you:

* Open a terminal emulator in your GUI (GNOME Terminal, Konsole, etc.)
* SSH into a machine
* Use ``screen`` or ``tmux``

Physical serial terminals (``/dev/ttyS0``) are only for:

* Direct serial cable connections
* Very old-style terminals
* Embedded systems with a serial console

**Think of it like:** PTY = virtual phone line, ``ttyS0`` = physical
phone jack.

Q2: What does the ``who`` output mean?
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   alice     tty2         2025-10-06 10:33
   alice     pts/2        2025-10-06 10:33 (:0)

**Explanation:**

* ``tty2`` = a virtual console (``Ctrl+Alt+F2``) running in the
  background -- this is often where the graphical session's login is
  actually anchored
* ``pts/2`` = the pseudo-terminal backing your GUI terminal window
* ``who`` reports login sessions and terminals from ``utmp``; exactly
  what shows up for a graphical desktop session depends on your display
  manager (GDM/LightDM/SDDM) and desktop environment

Q3: SSH terminal output explained
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   bob  pts/0  2025-10-06 05:33 (203.0.113.50)

**Explanation:**

* ``pts/0`` = first pseudo-terminal on that remote machine
* ``203.0.113.50`` = your local machine's IP (where you SSH'd from) --
  shown here as a documentation-reserved address (RFC 5737); yours will
  be whatever your actual machine's IP is
* You're connected over the network, not a serial cable

**Why not ``/dev/ttyS0``?**

* ``/dev/ttyS0`` is only for direct physical serial connections
* SSH creates a virtual terminal over the network
* Modern remote access uses network PTYs, not serial ports

**Analogy:** it's like video calling (SSH/PTY) vs. using a landline
phone (serial port).

Q4: Can I access virtual consoles from a GUI session?
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Answer:** yes! You can switch anytime.

From a GUI desktop:

* Press ``Ctrl+Alt+F1`` through ``Ctrl+Alt+F6`` to access virtual
  consoles
* Press ``Ctrl+Alt+F7`` (or ``F1``/``F2`` on some systems) to return to
  the GUI

**What's happening:**

* Virtual consoles (``tty1``-``tty6``) are always running in the
  background
* Your GUI runs on one of them too (historically ``tty7``; commonly
  ``tty1`` or ``tty2`` on modern systemd/Wayland setups)
* They're independent -- like having multiple screens

**Analogy:** think of it like alt-tabbing between full-screen apps, but
at a deeper system level.
