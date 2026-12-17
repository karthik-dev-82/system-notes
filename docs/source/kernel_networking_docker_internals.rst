Linux Kernel Networking, Docker, iptables & OverlayFS
==========================================================

A bite-sized guide covering how networking works inside the Linux
kernel, how Docker containers run, how filesystems and networks
interact, and the inspection tools (``tcpdump``, ``netstat``) plus deep
dives into ``iptables`` and OverlayFS.

.. seealso::
   :doc:`network_interfaces` covers the veth/bridge/NAT basics from the
   networking side; this page focuses on the kernel mechanics
   underneath (netfilter chains, OverlayFS internals) and on
   :doc:`docker_dev_environment`'s companion piece, container internals.

1. Linux Kernel Networking -- The Post Office Analogy
----------------------------------------------------------

Think of the kernel as a giant post office inside your computer.

**The journey of a packet (incoming):**

1. **NIC** (Network Interface Card) -- the mailbox on your street.
   Receives raw electrical signals.
2. **Device Driver** -- the postman who picks up mail from the mailbox
   and brings it inside.
3. **Network Stack (TCP/IP layers)** -- the sorting room. Each layer
   peels off one envelope:

   * Link layer (Ethernet) -- checks the street address
   * IP layer -- checks the city/country
   * TCP/UDP layer -- checks which apartment (port)

4. **Socket** -- the mailbox of a specific app (e.g., Chrome, SSH).
5. App reads data via system calls like ``recv()``.

Outgoing is the same in reverse -- app writes to socket, kernel adds
envelopes, NIC sends signals out.

.. uml::

   !theme plain
   skinparam defaultFontSize 12
   rectangle "Application (Chrome)" as App #LightGreen
   rectangle "Socket" as Sock #LightBlue
   rectangle "TCP / UDP Layer" as L4 #LightBlue
   rectangle "IP Layer" as L3 #LightBlue
   rectangle "Ethernet Layer" as L2 #LightBlue
   rectangle "Device Driver" as Drv #LightSalmon
   rectangle "NIC Hardware" as NIC #LightSalmon
   rectangle "Outside Network" as Net #GreenYellow
   App <--> Sock
   Sock <--> L4
   L4 <--> L3
   L3 <--> L2
   L2 <--> Drv
   Drv <--> NIC
   NIC <--> Net
   note right of L4
     Ports live here
     (e.g., 80, 443, 22)
   end note
   note right of L3
     IP addresses live here
     Routing decisions made
   end note

2. How Docker Runs Inside the Kernel
------------------------------------------

**Key idea:** a Docker container is NOT a mini-VM. It's just a regular
Linux process wearing a costume.

The kernel uses two main tricks:

Namespaces -- "The Illusion Glasses"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each container gets its own private view of the system. Like giving
someone glasses that show only their own room, even though they're in a
shared house.

Types of namespaces:

* **PID namespace** -- sees only its own processes
* **NET namespace** -- its own network interfaces, IP, routes
* **MNT namespace** -- its own filesystem mounts
* **UTS namespace** -- its own hostname
* **IPC, USER** -- its own users, message queues

.. note::
   Two more namespace types exist on modern kernels -- **Cgroup**
   (isolates the view of cgroup hierarchies) and **Time** (lets a
   container have its own boot/monotonic clock offsets, since Linux
   5.6). They're real, just less central to how Docker isolates a
   container day-to-day than the six above.

Cgroups -- "The Resource Meter"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Limits how much CPU, RAM, disk I/O each container can use. Like a power
strip with a circuit breaker per outlet.

.. uml::

   !theme plain
   rectangle "Linux Kernel (shared by all)" as Kernel #LightSalmon
   rectangle "Container A Process" as CA #LightGreen
   rectangle "Container B Process" as CB #LightBlue
   rectangle "Host Process" as Host #GreenYellow
   CA --> Kernel
   CB --> Kernel
   Host --> Kernel
   note top of CA
     Sees only its own:
     PIDs, network, files
     (via namespaces)
   end note
   note top of CB
     Different namespace
     Different illusion
   end note
   note bottom of Kernel
     ONE kernel for everyone
     No virtualization
     cgroups limit resources
   end note

3. Filesystem in Containers
--------------------------------

Layered cake analogy:

* **Base image** (e.g., Ubuntu) = bottom layer, read-only
* **App layer** (your code) = middle layer, read-only
* **Container writable layer** = top layer, the only one you can write
  to

Uses OverlayFS -- the kernel merges these layers so the container sees
one filesystem. Changes only go to the top layer (copy-on-write -- like
tracing paper on top of a book).

**Volumes** = a tunnel from the host filesystem into the container,
bypassing the layers. Useful for databases.

(Deep internals covered in :ref:`overlayfs-internals` below.)

4. Container Networking
----------------------------

Each container has its own NET namespace (its own private network
stack). To talk to the world:

* Docker creates a virtual ethernet pair (**veth**) -- like a magic pipe
  with two ends.
* One end goes inside the container (looks like ``eth0``).
* The other end attaches to a bridge (``docker0``) on the host -- a
  virtual switch.
* The host uses ``iptables`` NAT to translate container IPs ↔ host IP
  for outside traffic.

.. uml::

   !theme plain
   rectangle "Container A\n(eth0: 172.17.0.2)" as CA #LightGreen
   rectangle "Container B\n(eth0: 172.17.0.3)" as CB #LightBlue
   rectangle "docker0 bridge\n(virtual switch)" as Bridge #LightSalmon
   rectangle "Host eth0\n(real NIC)" as HostNIC #GreenYellow
   rectangle "Internet" as Net
   CA <--> Bridge : veth pair
   CB <--> Bridge : veth pair
   Bridge <--> HostNIC : iptables NAT
   HostNIC <--> Net
   note right of Bridge
     All containers
     plug in here
     like a switch
   end note
   note bottom of HostNIC
     NAT rewrites
     source IP so
     outside world
     sees host IP
   end note

Quick Recap (Everything in One Place)
------------------------------------------

**Kernel networking:**
Layered post office -- each layer (Ethernet → IP → TCP/UDP → Socket)
peels an envelope.

**Docker:**
Regular processes wearing costumes made of namespaces (illusion) and
cgroups (limits). Same kernel as the host -- no VM.

**Container filesystem:**
Layered cake using OverlayFS; writes land on top via copy-up, deletes
use whiteouts. Lower layers shared across containers → big disk
savings.

**Container networking:**
veth pairs plug each container into the ``docker0`` virtual switch.
``iptables`` NAT (DNAT + MASQUERADE) bridges container IPs to the
outside world.

**iptables:**
4 tables (``filter``, ``nat``, ``mangle``, ``raw``), 5 chains
(PRE/IN/FWD/OUT/POST-ROUTING). Rules match packets → apply targets
(``ACCEPT``, ``DROP``, ``DNAT``, ``MASQUERADE``). ``conntrack``
remembers connections so replies auto-NAT back.

**Inspection tools:**
``netstat``/``ss`` -- phone directory (who's connected, listening, by
which process). ``tcpdump`` -- wiretap (actual packets flowing on the
wire).

The Parts
------------

* :doc:`kernel_networking_tools`: netstat/ss and tcpdump, the tools for seeing what the network stack is doing.
* :doc:`kernel_networking_iptables`: the kernel firewall: tables, chains, rules and targets, how Docker uses them, and connection tracking.
* :doc:`kernel_networking_overlayfs`: the layered filesystem behind container images: directory roles, reads, and copy-up writes.

.. toctree::
   :maxdepth: 1
   :hidden:

   kernel_networking_tools
   kernel_networking_iptables
   kernel_networking_overlayfs

See Also
-------------

* :doc:`docker_packet_journey_interactive`: follow one packet through the stack
* :doc:`overlayfs_interactive`: copy-up and whiteouts, hands-on
* :doc:`network_interfaces_interactive`: the interface types Docker builds on
