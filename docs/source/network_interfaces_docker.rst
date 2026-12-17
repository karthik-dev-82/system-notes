Network Interfaces: Docker, NAT and Namespaces
==============================================

Part of the :doc:`network_interfaces` guide: how Docker wires containers together: bridging versus NAT, port forwarding, a web server example, and network namespaces.

Docker Networking (How It All Fits Together)
--------------------------------------------------

The Default Docker Setup
~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Host Computer" {
     component "eth0\n(Physical)\n192.168.1.100" as eth0 #lightgreen
     component "docker0\n(Bridge)\n172.17.0.1" as docker0 #orange
     rectangle "Container 1" {
       component "eth0 in container\n172.17.0.2" as c1_eth
       component "veth-abc" as veth1 #yellow
     }
     rectangle "Container 2" {
       component "eth0 in container\n172.17.0.3" as c2_eth
       component "veth-def" as veth2 #yellow
     }
     c1_eth -up-> veth1
     veth1 -up-> docker0
     c2_eth -up-> veth2
     veth2 -up-> docker0
     docker0 -up-> eth0
   }
   cloud "Internet" as internet
   eth0 -up-> internet

**How it works:**

1. Docker creates a bridge called ``docker0`` (like a virtual switch)
2. Each container gets a veth pair (like a virtual cable)
3. One end goes in the container, one end plugs into ``docker0``
4. Bridge connects to host's physical network (``eth0``)
5. NAT magic lets containers reach the internet

**Think of it like:** An apartment building (``docker0``) where each
apartment (container) has an intercom (veth) connected to the main
switchboard (``docker0``), which connects to the outside phone line
(``eth0``).

Bridging vs NAT (The Two Key Concepts)
--------------------------------------------

Bridge Mode - "Everyone Gets a Real Address"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The Big Idea:** All devices on the bridge act like they're on the same
physical network.

**Analogy:** Like an office with multiple phone extensions. Everyone has
the same area code and can call each other directly.

.. uml::

   !theme plain
   skinparam backgroundColor white
   cloud "Router\n192.168.1.1" as router
   rectangle "Bridge (br0)" as bridge #orange {
     component "Container 1\n192.168.1.10" as c1
     component "Container 2\n192.168.1.11" as c2
     component "Host\n192.168.1.5" as host
   }
   router <-down-> bridge
   note right: All devices have IPs\non the SAME network\n(192.168.1.x)

**What happens:**

* Container 1 has IP: ``192.168.1.10``
* Container 2 has IP: ``192.168.1.11``
* Your laptop can ping them directly!
* They all appear on your home network

**Use case:** VMs that need to be visible on your LAN

NAT Mode - "Hidden Behind One Address"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The Big Idea:** Containers hide behind the host's IP address. The host
translates addresses for them.

**Analogy:** Like a company with one main phone number. When you call, the
receptionist forwards your call to the right person's extension. From
outside, you only see the main number!

.. uml::

   !theme plain
   skinparam backgroundColor white
   cloud "Internet" as internet
   rectangle "Host (NAT Gateway)\n192.168.1.100" as host #lightgreen {
     rectangle "Container 1\n172.17.0.2" as c1
     rectangle "Container 2\n172.17.0.3" as c2
   }
   c1 -> host: Want to access\ngoogle.com
   host -> internet: Request from\n192.168.1.100\n(host's IP, not container's!)
   internet -> host: Response
   host -> c1: Forward response
   note right of host: Host rewrites packets:\n- Outgoing: Replace container IP with host IP\n- Incoming: Replace host IP with container IP

**What happens:**

*Container perspective:*

* Container IP: ``172.17.0.2``
* Wants to visit: ``google.com``

*What NAT does:*

1. Container sends packet with source IP: ``172.17.0.2``
2. Host changes it to: ``192.168.1.100`` (host's real IP)
3. Internet sees request from ``192.168.1.100``
4. Response comes back to ``192.168.1.100``
5. Host changes destination to ``172.17.0.2``
6. Container receives response!

**Think of it like:** Your home WiFi! All your devices (phone, laptop, TV)
have private IPs like ``192.168.1.x``, but to the internet they all appear
to come from one public IP address. Your router does NAT!

Bridge vs NAT Comparison
~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 35 40

   * - Aspect
     - Bridge
     - NAT
   * - Container IPs
     - Real IPs on your network (``192.168.1.x``)
     - Private IPs (``172.17.0.x``)
   * - Visible from outside?
     - ✅ Yes!
     - ❌ No (unless port forwarded)
   * - IP addresses used
     - More (each container needs one)
     - Fewer (all share host IP)
   * - Security
     - Less (containers exposed)
     - More (containers hidden)
   * - Analogy
     - Office with phone extensions
     - Company with one main number
   * - Use case
     - VMs on LAN
     - Docker containers (default)

.. note::
   **Worth knowing:** Docker's *default* network driver is also called
   "bridge" (it's what creates ``docker0``), but that default driver is the
   **NAT** case above, not the "everyone gets a real LAN IP" case. To get
   true Bridge Mode behavior for a container — a real IP on your LAN — you'd
   use a driver like ``macvlan``/``ipvlan``, or attach it to your host's own
   ``br0`` the way a VM would be. The name "bridge" gets reused for both the
   underlying Linux bridge device and Docker's default (NAT'd) network
   driver, which is a common source of confusion.

Port Forwarding with NAT
-----------------------------

**The Problem:** Containers use NAT, so they're hidden. How does the world
access a web server in a container?

**The Solution:** Port forwarding!

.. uml::

   !theme plain
   skinparam backgroundColor white
   actor "User on Internet" as user
   cloud "Internet" as internet
   rectangle "Host\n192.168.1.100" as host #lightgreen
   rectangle "Container\n172.17.0.2\nNginx on port 80" as container
   user -> internet: Visit 192.168.1.100:8080
   internet -> host: Request to port 8080
   host -> host: Port forward rule:\n8080 -> 172.17.0.2:80
   host -> container: Forward to container port 80
   container -> host: Response
   host -> internet: Send response
   internet -> user: Website loads!
   note right of host: Rule: "Traffic to my port 8080\ngoes to container's port 80"

**Docker command:**

.. code-block:: bash

   docker run -p 8080:80 nginx
   # Means: Forward host's port 8080 to container's port 80

**Think of it like:** The receptionist (host) knows "When someone asks for
extension 8080, forward them to extension 80 in room 172.17.0.2"

Real-World Example: Web Server Setup
------------------------------------------

**Scenario:** Run 3 web servers on one Linux machine

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Physical Server" {
     component "eth0\n(Physical)\n203.0.113.10" as eth0 #lightgreen
     component "docker0\n(Bridge)" as bridge #orange
     rectangle "Nginx Container\n172.17.0.2" {
       component "Port 80" as nginx80
     }
     rectangle "Apache Container\n172.17.0.3" {
       component "Port 80" as apache80
     }
     rectangle "Node.js Container\n172.17.0.4" {
       component "Port 3000" as node3000
     }
     nginx80 -up-> bridge
     apache80 -up-> bridge
     node3000 -up-> bridge
     bridge -up-> eth0
   }
   cloud "Internet" as internet
   internet -down-> eth0
   note right of eth0
   Port forwarding:
   - 203.0.113.10:80 -> Nginx:80
   - 203.0.113.10:8080 -> Apache:80
   - 203.0.113.10:3000 -> Node.js:3000
   end note

**Setup commands:**

.. code-block:: bash

   # Start 3 web servers with port forwarding
   docker run -d -p 80:80 nginx
   docker run -d -p 8080:80 httpd
   docker run -d -p 3000:3000 node-app

   # Now:
   # http://203.0.113.10:80    -> Nginx
   # http://203.0.113.10:8080  -> Apache
   # http://203.0.113.10:3000  -> Node.js

Virtual Network Namespaces
--------------------------------

**The Big Idea:** Each container has its own private view of the network.
It's like each container lives in a separate universe!

**Analogy:** Imagine each container gets its own imaginary house. Inside
that house, it can have its own ``eth0``, its own ``lo``, its own IP
addresses. But it's all virtual - they don't interfere with each other!

.. uml::

   !theme plain
   skinparam backgroundColor white
   rectangle "Host Network Namespace" {
     component "eth0 (real)" as host_eth #lightgreen
     component "docker0" as docker0 #orange
     component "lo" as host_lo
   }
   rectangle "Container 1 Namespace" {
     component "eth0 (virtual)" as c1_eth #yellow
     component "lo" as c1_lo #lightblue
     note right: Container thinks it has\nits own eth0, but it's\nreally a veth!
   }
   rectangle "Container 2 Namespace" {
     component "eth0 (virtual)" as c2_eth #yellow
     component "lo" as c2_lo #lightblue
   }
   c1_eth -up-> docker0
   c2_eth -up-> docker0

**What this means:**

* Each container sees ``eth0`` inside itself
* But it's actually a veth end connected to the bridge
* Containers are isolated - they can't see each other's interfaces
* Host manages all the real networking

**Think of it like:** Each container plays a video game where they think
they're the only player, but really the host computer is running all the
games simultaneously!
