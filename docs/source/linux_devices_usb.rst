Linux Devices: USB and the Arduino Example
==========================================

Part of the :doc:`linux_devices` guide: how USB devices are layered, and a worked Arduino example.

USB Devices - Understanding the Layers
-------------------------------------------

.. seealso::
   See :doc:`usb_binding_interactive` for a hands-on version of this
   section -- plug devices in, watch class drivers bind instantly and
   vendor-chip drivers fail until installed, and see exactly how
   ``/dev/ttyUSB*`` numbering is allocated.

The Key Concept
~~~~~~~~~~~~~~~~~~~

USB devices create multiple layers -- USB is just the transport
mechanism!

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "USB (transport only)" as usb #LightGray
   rectangle "Protocol layer\n(what the device speaks)" as proto #LightBlue
   rectangle "Device file\n(what you actually use)" as devfile #LightGreen
   usb -down-> proto : carries raw bytes
   proto -down-> devfile : kernel driver\ntranslates protocol
   note right of proto
     Mass Storage, CDC-ACM, HID,
     UVC, UAC, Printer, or a
     vendor-specific chip protocol
     (FTDI, CH340, CP210x, ...)
   end note

**Analogy:**

* USB = the postal truck (transportation)
* Protocol on top = the letter format (what the message means)

Example 1: Arduino Connected via USB
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What happens:**

1. USB layer detects hardware:

   .. code-block:: bash

      lsusb  # Shows "Arduino Uno"
      # Creates: /dev/bus/usb/001/005

2. Serial layer created for communication:

   .. code-block:: text

      # Linux creates: /dev/ttyACM0
      # This "translates" USB to Arduino's serial protocol

**Why two devices?**

* Arduino speaks the serial protocol (UART), not raw USB
* ``/dev/ttyACM0`` is the translator
* USB just transports the serial data

You cannot do:

.. code-block:: bash

   echo "LED ON" > /dev/bus/usb/001/005  # Too low-level!

You must do:

.. code-block:: bash

   echo "LED ON" > /dev/ttyACM0  # Speaks Arduino's language!

Understanding CDC-ACM Protocol
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What is CDC-ACM?**

* **CDC** = Communications Device Class (a USB standard for
  communication devices)
* **ACM** = Abstract Control Model (makes USB look like old-school
  serial ports)

**Analogy:** CDC-ACM is like a universal translator that makes your
modern USB device speak "old serial port language" so Linux can
understand it easily.

**Why Arduino uses CDC-ACM:**

* Arduino needs to send/receive text and data (like old modems did)
* CDC-ACM is perfect for this -- it's designed for devices that need
  serial communication
* Your computer already knows how to talk CDC-ACM (built into Linux)
* Creates ``/dev/ttyACM0`` automatically -- no special drivers needed!

**Other devices that use CDC-ACM:**

* 3D printer controllers
* GPS receivers
* Some microcontroller boards (Teensy, STM32)
* USB modems

Different USB Serial Protocols
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Not all USB serial devices use CDC-ACM! Here are the common ones:

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 15 30 40

   * - Protocol
     - Device Name
     - Used By
     - Notes
   * - CDC-ACM
     - ``/dev/ttyACM0``
     - Arduino, 3D printers, modern microcontrollers
     - Standard USB device class, no driver needed
   * - FTDI
     - ``/dev/ttyUSB0``
     - Older Arduinos, many USB-serial adapters
     - Requires FTDI chip; ``ftdi_sio`` driver, very reliable
   * - CP210x
     - ``/dev/ttyUSB0``
     - ESP8266, ESP32, some dev boards
     - Silicon Labs chip, ``cp210x`` driver usually built-in
   * - CH340
     - ``/dev/ttyUSB0``
     - Cheap Arduino clones, budget adapters
     - Chinese chip, ``ch341`` driver -- built into modern kernels,
       older ones may need it installed
   * - PL2303
     - ``/dev/ttyUSB0``
     - Older USB-serial cables
     - Prolific chip, ``pl2303`` driver, common but aging

**Key difference:**

* ``ttyACM`` = uses the standard USB CDC device class (modern, built-in
  support)
* ``ttyUSB`` = uses a separate vendor-specific chip that converts USB to
  serial (needs that chip's specific driver)

CDC-ACM and FTDI/CP210x/CH340/PL2303 are two different kinds of thing,
not peers. CDC-ACM (like Mass Storage, HID, UVC, and UAC, further
below) is an official USB device **class**: a standard the kernel
already ships generic support for, which is why no extra driver is
needed. FTDI/CP210x/CH340/PL2303 are specific **vendor chips** with no
standard class descriptor -- each one needs its own dedicated kernel
driver (``ftdi_sio``, ``cp210x``, ``ch341``, ``pl2303``) to expose a
serial-like interface at all. That's why CDC-ACM "just works" while
the others depend on whether that particular chip's driver is
present.

**Analogy:**

* CDC-ACM = speaking English directly (everyone understands)
* FTDI/CH340/etc. = speaking through a translator (needs the right
  translator)

Example 2: External USB Hard Drive Connected
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What happens:**

1. USB layer detects hardware:

   .. code-block:: bash

      lsusb  # Shows "Western Digital External HDD"
      # Creates: /dev/bus/usb/001/006

2. Storage layer created for file access:

   .. code-block:: text

      # Linux creates: /dev/sdb (entire drive)
      # Also creates: /dev/sdb1, /dev/sdb2 (partitions)

**Why this device structure?**

* Hard drive speaks the Mass Storage protocol, not raw USB
* ``/dev/sdb`` is the block device translator
* USB just transports the storage commands

You cannot do:

.. code-block:: bash

   cat /dev/bus/usb/001/006  # Too low-level! Makes no sense!

You must do:

.. code-block:: bash

   mount /dev/sdb1 /mnt/usb  # Speaks storage language!
   ls /mnt/usb               # Access your files

Key Difference: Arduino vs USB Hard Drive
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "USB Cable" as usb1 #LightGray
   rectangle "/dev/bus/usb/001/005\n(raw USB)" as raw1 #LightGray
   rectangle "/dev/ttyACM0\n(serial translator)" as tty #LightSalmon
   rectangle "echo data > /dev/ttyACM0\n(sequential byte stream)" as arduino_use #LightGreen
   usb1 -down-> raw1
   raw1 -down-> tty
   tty -down-> arduino_use

   rectangle "USB Cable " as usb2 #LightGray
   rectangle "/dev/bus/usb/001/006\n(raw USB)" as raw2 #LightGray
   rectangle "/dev/sdb\n(storage translator)" as sdb #LightBlue
   rectangle "mount /dev/sdb1 /mnt/usb\n(random access to blocks)" as hdd_use #LightGreen
   usb2 -down-> raw2
   raw2 -down-> sdb
   sdb -down-> hdd_use

**Think of it like:**

* Arduino = talking through a walkie-talkie (character stream)
* Hard drive = reading books from a library shelf (random access)

Both use the same USB truck for delivery, but the packages inside are
completely different!

Different USB Device Types
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   /dev/sda1          # USB storage (Mass Storage protocol)
   /dev/video0        # USB webcam (Video protocol)
   /dev/usb/lp0       # USB printer (Printer protocol)
   /dev/ttyACM0       # Arduino (CDC-ACM serial protocol)
   /dev/ttyUSB0       # FTDI/CH340 serial adapter
   /dev/hidraw0       # USB mouse/keyboard (HID protocol)

Common USB Protocol Types:

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 35 45

   * - Protocol
     - What It Does
     - Device Examples
   * - Mass Storage (MSC)
     - Access files and folders
     - USB flash drives, external HDDs, cameras in storage mode
   * - CDC-ACM
     - Serial communication
     - Arduino Uno, modern microcontrollers
   * - HID (Human Interface Device)
     - Input from humans
     - Keyboards, mice, game controllers, joysticks
   * - Video (UVC)
     - Capture video
     - Webcams, capture cards
   * - Audio (UAC)
     - Play/record sound
     - USB microphones, USB speakers, audio interfaces
   * - Printer
     - Send documents to print
     - USB printers, some label makers
   * - Vendor-specific serial chip
     - Convert USB to serial (non-standard, needs its own driver)
     - FTDI/CP210x/CH340 adapters, ESP32 boards, older Arduinos

**Remember:** USB is just the cable and connector. The protocol (or
chip) on top determines what the device actually does, and whether it
needs a dedicated driver.

Real-World Example: Arduino via USB
-----------------------------------------

When you connect Arduino to Linux:

1. **USB detection (physical layer):**

   * ``lsusb`` shows: "Arduino Uno"
   * USB handles power and electrical signals

2. **Serial device creation (protocol layer):**

   * Linux creates: ``/dev/ttyACM0``
   * Translates between USB transport and serial protocol
   * Arduino understands serial, not raw USB

3. **Terminal usage (user layer):**

   * You open a terminal window (uses ``/dev/pts/0``)
   * You type: ``echo "BLINK" > /dev/ttyACM0``
   * Path: Terminal → Serial device → USB hardware → Arduino

Three layers working together!
