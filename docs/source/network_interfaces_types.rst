Network Interfaces: The Types
=============================

Part of the :doc:`network_interfaces` guide: physical, loopback, veth, bridge, TUN/TAP and VLAN interfaces, a smart-home example, and how one card carries many interfaces.

Types of Network Interfaces
--------------------------------

1. Physical Interfaces (Real Hardware)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The Big Idea:** These are actual physical network cards plugged into your
computer.

.. code-block:: text

   eth0    = First Ethernet port (wired cable)
   eth1    = Second Ethernet port
   wlan0   = WiFi adapter
   wlan1   = Second WiFi adapter

**Analogy:** Like having multiple doors in your house - a front door, back
door, and garage door. Each is a real, physical entrance.

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Your Computer" {
     component "eth0\n(Physical)" as eth0 #lightgreen
     component "wlan0\n(Physical)" as wlan0 #lightgreen
   }
   cloud "Internet via Cable" as cable
   cloud "Internet via WiFi" as wifi
   eth0 -down-> cable
   wlan0 -down-> wifi
   note right of eth0: Real network card\nPhysical hardware
   note right of wlan0: Real WiFi chip\nPhysical hardware

**How to see them:**

.. code-block:: bash

   ip link show
   # or
   ifconfig

2. Loopback Interface (``lo``)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The Big Idea:** A special interface that points back to yourself. Like
talking to yourself in the mirror!

* **Name:** ``lo`` (loopback)
* **IP Address:** Conventionally ``127.0.0.1`` (or ``localhost``) -- but
  the whole ``127.0.0.0/8`` block (16+ million addresses) routes to
  loopback, not just that one address

**Analogy:** It's like sending a letter to yourself. You write it, put it in
your own mailbox, and take it back out. It never leaves your house!

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Your Computer" {
     component "Application A" as AppA
     component "Application B" as AppB
     component "lo (127.0.0.1)" as lo #lightblue
   }
   AppA -> lo: Send data
   lo -> AppB: Deliver data
   note right: Never leaves\nthe computer!

**Use case:**

* Testing web servers locally: ``http://localhost:8080``
* Database on same machine: Connect to ``127.0.0.1:3306``

3. Virtual Interfaces (Software-Based)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

These don't have physical hardware - they're created by software!

a) Virtual Ethernet Pairs (``veth``)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

**The Big Idea:** a virtual cable with exactly two ends (a "pair").
Whatever goes in one end comes out the other. You can wire those two
ends into any two network namespaces you like -- Docker's specific
choice is to put one end inside a container and leave the other end on
the host.

**Analogy:** imagine two tin cans connected by a string. Whatever you
say into one can, the other can hears! It's a private phone line.

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Container" {
     component "eth0" as veth0 #yellow
   }
   rectangle "Host" {
     component "veth1234...\n(host-side end)" as veth1 #LightBlue
   }
   veth0 <--> veth1 : Virtual cable\n(one veth pair)
   note bottom of veth1
     This host-side end plugs into
     the docker0 bridge (next section)
     so the container can reach the
     outside world -- and other
     containers, via the bridge.
   end note

**Use case:** Docker gives every container its own veth pair, connecting
that container to the host -- specifically, to the ``docker0`` bridge
on the host side (see next section).

b) Bridge Interfaces (``br0``, ``docker0``)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

**The Big Idea:** A virtual network switch that connects multiple interfaces
together.

**Analogy:** Like a power strip! You plug multiple devices into one power
strip, and they all get electricity. A bridge lets multiple network
interfaces share the same network.

.. uml::

   !theme plain
   skinparam backgroundColor white
   component "docker0\n(Bridge)" as bridge #orange
   component "Container 1\nveth-abc" as c1
   component "Container 2\nveth-def" as c2
   component "Container 3\nveth-ghi" as c3
   component "Host eth0" as eth0 #lightgreen
   c1 -down-> bridge
   c2 -down-> bridge
   c3 -down-> bridge
   bridge -down-> eth0
   note right of bridge: Virtual switch\nconnects everyone!

**Use case:**

* Docker creates ``docker0`` bridge
* All containers connect to this bridge
* Bridge connects to your physical network

**See bridges:**

.. code-block:: bash

   brctl show
   # or
   ip link show type bridge

c) TUN/TAP Interfaces
^^^^^^^^^^^^^^^^^^^^^^^^

**The Big Idea:**

* **TUN** = Tunnel for IP packets (Layer 3) - Operates at IP level. Used by
  most VPNs (OpenVPN, WireGuard). Only handles IP packets.
* **TAP** = Virtual Ethernet card (Layer 2) - Operates at Ethernet level.
  Can handle any Ethernet traffic (ARP, IPv6, etc.). Used when you need a
  full virtual network card, like connecting VMs to a bridge.

**Analogy:** TUN is like a dedicated secret tunnel for cars only (IP
packets). TAP is like a complete road that handles cars, bikes, pedestrians
- everything (all Ethernet traffic).

**Use cases:**

* ``tun0``: VPNs! When you connect to a VPN, it creates a ``tun0`` interface
* ``tap0``: VM networking, creating a virtual Ethernet card that acts like
  it's plugged into a network

Most VPNs use ``tun`` because they only need to tunnel IP traffic, which is
more efficient.

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Your Computer" {
     component "Application" as app
     component "tun0\n(VPN tunnel)" as tun #pink
     component "eth0\n(Physical)" as eth #lightgreen
   }
   cloud "VPN Server" as vpn
   cloud "Internet" as internet
   app -> tun: Traffic goes to VPN
   tun -> eth: Encrypted packets
   eth -> internet
   internet -> vpn: Through encrypted tunnel

d) VLAN Interfaces (``eth0.10``, ``eth0.20``)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

**The Big Idea:** Split one physical network card into multiple virtual
networks.

**Analogy:** Like apartments in a building. The building has one entrance
(physical network card), but inside are separate apartments (VLANs) with
their own doorbells.

.. uml::

   !theme plain
   skinparam backgroundColor white
   component "eth0 (Physical)" as eth0 #lightgreen
   component "eth0.10\nVLAN 10\nDevelopment" as vlan10 #lavender
   component "eth0.20\nVLAN 20\nProduction" as vlan20 #lavender
   component "eth0.30\nVLAN 30\nGuest WiFi" as vlan30 #lavender
   eth0 -down-> vlan10
   eth0 -down-> vlan20
   eth0 -down-> vlan30
   note bottom: One physical card,\nmultiple virtual networks!

**Use case:** Separating different types of traffic on the same cable!

Real-Life Example: Your Smart Home
--------------------------------------

Imagine you have one ethernet cable running through your house wall (like
one big pipe). Instead of drilling more holes for more cables, you create
virtual lanes inside that one cable!

.. uml::

   skinparam backgroundColor white
   skinparam shadowing false
   rectangle "Physical Cable (eth0)\n🔌 One pipe with 3 lanes" as physical #lightgreen {
     rectangle "VLAN 10: Family Devices\n📱💻 Tablets, laptops" as vlan10 #lightblue
     rectangle "VLAN 20: Security Cameras\n📹 Always recording" as vlan20 #yellow
     rectangle "VLAN 30: Guest WiFi\n👥 Visitors' phones" as vlan30 #pink
   }
   note right of physical
     Same cable, but traffic
     never mixes! Like HOV lanes
     on a highway 🛣️
   end note

**Why This Matters:**

* **Without VLANs:** Guests on your WiFi could potentially see your security
  camera feeds! 😱
* **With VLANs:**

  * Your cameras (VLAN 20) only talk to your recording system
  * Guests (VLAN 30) can only reach the internet
  * Your family devices (VLAN 10) can access everything they need

All traveling on the same physical cable, but completely separated like
cars in different highway lanes that can't cross over!

How One Physical Card Has Multiple Interfaces
---------------------------------------------------

The Magic: Virtual Interfaces on Top of Physical
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Think of it like this:

.. code-block:: text

   Physical eth0 (the actual network card)
       ├── eth0 (main IP: 192.168.1.10)
       ├── eth0.10 (VLAN 10)
       └── eth0.20 (VLAN 20)

**Analogy:** Your house (physical) has one street address, but inside you
have multiple rooms (virtual interfaces), each with a different purpose!

The old ``ifconfig`` (net-tools) world used to show extra IPs on the same
card as separately-named aliases, ``eth0:0``, ``eth0:1``, and so on. The
modern ``iproute2`` commands below do the same job -- one card answering to
multiple IPs -- but without a separate alias name: running ``ip addr show``
afterward lists all the addresses under the same ``eth0``.

Example: Multiple IPs on One Card
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Main interface
   ip addr add 192.168.1.10/24 dev eth0

   # Add more IPs to same physical card!
   ip addr add 192.168.1.11/24 dev eth0
   ip addr add 192.168.1.12/24 dev eth0

   # Now one network card responds to 3 different IP addresses,
   # all listed under the same "eth0" (no eth0:0/eth0:1 aliases)

**Why would you do this?**

* Web server hosting multiple websites
* Testing different network configurations
* Running multiple services on different IPs
