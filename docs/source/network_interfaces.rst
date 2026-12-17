Linux Network Interfaces - The Simple Explanation
=====================================================

What's a Network Interface?
-------------------------------

**Analogy:** Think of network interfaces like mailboxes. Your house might have:

* A physical mailbox on the street (hardware)
* A PO Box at the post office (virtual)
* An office mailbox at work (another virtual one)

All receive mail for you, but they're different "interfaces" to the postal
system!

**In Linux:** A network interface is how your computer sends and receives
data on a network. It's like a doorway for network traffic.

.. note::
   The names below (``eth0``, ``wlan0``, ...) are the classic naming scheme.
   Most modern distros now use "predictable network interface names" instead
   (e.g. ``enp0s3``, ``wlp2s0``), based on hardware bus location. Same
   concepts apply — just don't be surprised if ``ip link show`` on a recent
   machine doesn't say ``eth0``.

.. _decoding-interface-names:

Decoding Predictable Interface Names
------------------------------------------

The new-style names aren't random -- each letter/number segment encodes
where the device sits, using ``systemd``'s naming scheme
(``systemd.net-naming-scheme``).

**Prefix -- what kind of interface:**

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 85

   * - Prefix
     - Meaning
   * - ``en``
     - Ethernet
   * - ``wl``
     - WLAN (Wi-Fi)
   * - ``ww``
     - WWAN (cellular/mobile broadband modem)

**Suffix -- where the device is attached:**

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 75

   * - Pattern
     - Meaning
   * - ``o<index>``
     - On-board device index, as numbered by the firmware/BIOS
       (e.g. ``eno1`` -- typically the built-in NIC on a server/desktop)
   * - ``s<slot>``
     - Hotplug slot index (e.g. ``ens33`` -- common on VMware VMs)
   * - ``p<bus>s<slot>``
     - PCI geographic location: bus number then slot number
       (e.g. ``enp0s3`` -- common on VirtualBox/KVM VMs)
   * - ``x<mac>``
     - Built from the interface's MAC address (e.g.
       ``enx78e7d1ea46da``) -- the fallback when nothing about the
       physical location is stable, common for USB Ethernet adapters

Putting it together, using the two examples from the note above:

* ``enp0s3`` = Ethernet, PCI bus ``0``, slot ``3``
* ``wlp2s0`` = **W**\ ireless **L**\ AN, PCI bus ``2``, slot ``0``

A trailing ``f<function>`` or ``d<dev_port>`` can show up too, for
multi-function PCI cards or NICs with more than one physical port -- e.g.
``enp0s3f1`` for the second function on that same PCI slot.

.. note::
   If none of these are stable enough (some virtualized/cloud setups
   fall back further), you'll still occasionally see the classic
   ``eth0``/``wlan0`` style -- it's the last resort in the scheme, not
   gone entirely.

Summary Cheat Sheet
------------------------

Interface Types
~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 15 20 50

   * - Type
     - Real or Virtual?
     - Example
     - Use Case
   * - Physical
     - ✅ Real
     - ``eth0``, ``wlan0``
     - Actual network card
   * - Loopback
     - Virtual
     - ``lo``
     - Talk to yourself (127.0.0.1)
   * - Bridge
     - Virtual
     - ``docker0``, ``br0``
     - Virtual network switch
   * - veth pair
     - Virtual
     - ``veth0`` ↔ ``veth1``
     - Connect containers
   * - VLAN
     - Virtual
     - ``eth0.10``
     - Separate networks on one cable
   * - TUN/TAP
     - Virtual
     - ``tun0``
     - VPN tunnels

Networking Modes
~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 20 25 40

   * - Mode
     - Visibility
     - IP Type
     - Analogy
   * - Bridge
     - External
     - Real IPs (``192.168.1.x``)
     - Office phone extensions
   * - NAT
     - Hidden
     - Private IPs (``172.17.0.x``)
     - Company main number

Key Commands
~~~~~~~~~~~~~~

.. code-block:: bash

   # See all network interfaces
   ip link show
   ip addr show

   # See bridges
   brctl show

   # See Docker networks
   docker network ls

   # See routing table
   ip route show

The Big Picture
--------------------

One physical network card can support:

* Multiple IP addresses (aliases)
* Multiple VLANs (separate networks)
* A bridge connecting many containers
* NAT hiding many containers behind one IP

All at the same time!

**It's like:** One building (physical card) with multiple businesses
(interfaces), each with their own phone system (networking), some shared
(bridge), some private (NAT), but all using the same internet connection
(physical network)!

**Final thought:** Linux networking is super flexible! The same piece of
hardware can be sliced and diced a hundred different ways using software.
That's the power of virtualization! 🚀

The Parts
------------

* :doc:`network_interfaces_types`: physical, loopback, veth, bridge, TUN/TAP and VLAN interfaces, a smart-home example, and how one card carries many interfaces.
* :doc:`network_interfaces_docker`: how Docker wires containers together: bridging versus NAT, port forwarding, a web server example, and network namespaces.

.. toctree::
   :maxdepth: 1
   :hidden:

   network_interfaces_types
   network_interfaces_docker

See Also
-------------

* :doc:`network_interfaces_interactive`: bridge, TUN/TAP and VLAN demos you can poke at
* :doc:`docker_packet_journey_interactive`: a live walk of a container packet
