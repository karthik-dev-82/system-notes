Kernel Networking: iptables
===========================

Part of the :doc:`kernel_networking_docker_internals` guide: the kernel firewall: tables, chains, rules and targets, how Docker uses them, and connection tracking.

6. iptables -- The Kernel's Bouncer System
------------------------------------------------

**Big idea:** ``iptables`` is a set of rules that the kernel checks on
every packet entering, leaving, or passing through. Think of it as
bouncers at different doors of a nightclub -- each bouncer has a list
and decides: let in, kick out, or redirect.

.. note::
   On modern kernels, ``iptables`` is actually a frontend to
   **netfilter** (the real engine inside the kernel). Newer systems use
   ``nftables``, but the concepts are the same.

The 4 Main Tables (Each Bouncer Has a Specialty)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 15 35 50

   * - Table
     - Job
     - Analogy
   * - ``filter``
     - Allow/block packets
     - Bouncer checking the guest list
   * - ``nat``
     - Rewrite addresses/ports
     - Receptionist changing your name tag
   * - ``mangle``
     - Modify packet headers
     - Tailor adjusting your outfit
   * - ``raw``
     - Skip connection tracking
     - VIP fast-lane

The 5 Chains (Doors Where Bouncers Stand)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. uml::

   !theme plain
   skinparam defaultFontSize 12
   rectangle "Incoming Packet" as In #GreenYellow
   rectangle "PREROUTING\n(before routing decision)" as Pre #LightSalmon
   rectangle "Routing Decision" as Route #LightBlue
   rectangle "INPUT\n(for local process)" as Input #LightGreen
   rectangle "Local Process" as App #LightGreen
   rectangle "FORWARD\n(passing through)" as Fwd #LightSalmon
   rectangle "OUTPUT\n(from local process)" as Out #LightGreen
   rectangle "POSTROUTING\n(before leaving)" as Post #LightSalmon
   rectangle "Outgoing Packet" as Wire #GreenYellow
   In --> Pre
   Pre --> Route
   Route --> Input : destined for us
   Route --> Fwd : destined elsewhere
   Input --> App
   App --> Out
   Out --> Post
   Fwd --> Post
   Post --> Wire
   note right of Pre
     NAT happens here
     for incoming
     (DNAT)
   end note
   note right of Post
     NAT happens here
     for outgoing
     (SNAT, MASQUERADE)
   end note

Memorize this flow:

* **PREROUTING** -- first stop for arriving packets
* **INPUT** -- packets for this machine
* **FORWARD** -- packets just passing through (e.g., router, Docker
  host)
* **OUTPUT** -- packets created by this machine
* **POSTROUTING** -- last stop before leaving

Rules and Targets
~~~~~~~~~~~~~~~~~~~~~

Each rule says: "If packet matches X, then do Y"

Common targets (Y):

* ``ACCEPT`` -- let it through
* ``DROP`` -- silently discard (bouncer pretends you don't exist)
* ``REJECT`` -- discard + send error reply (bouncer says "go away")
* ``DNAT`` -- change destination address
* ``SNAT`` / ``MASQUERADE`` -- change source address
* ``LOG`` -- write to syslog, then continue

Real Examples
~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Block all incoming SSH except from 192.168.1.0/24
   iptables -A INPUT -p tcp --dport 22 -s 192.168.1.0/24 -j ACCEPT
   iptables -A INPUT -p tcp --dport 22 -j DROP

   # View current rules
   iptables -L -v -n              # filter table
   iptables -t nat -L -v -n       # nat table

   # How Docker hides containers behind host IP (MASQUERADE)
   iptables -t nat -A POSTROUTING -s 172.17.0.0/16 ! -o docker0 -j MASQUERADE

How Docker Uses iptables
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

When you run ``docker run -p 8080:80 nginx``, Docker silently writes
rules like:

.. uml::

   !theme plain
   rectangle "External Client\nhits host:8080" as Ext #GreenYellow
   rectangle "PREROUTING\nDNAT rule" as Pre #LightSalmon
   rectangle "Container nginx\n172.17.0.2:80" as Cont #LightGreen
   rectangle "Reply packet" as Reply #LightBlue
   rectangle "POSTROUTING\nMASQUERADE" as Post #LightSalmon
   rectangle "Client sees reply\nfrom host IP" as Client #GreenYellow
   Ext --> Pre
   Pre --> Cont : rewrite dest\nto 172.17.0.2:80
   Cont --> Reply
   Reply --> Post
   Post --> Client : rewrite source\nto host IP
   note bottom of Pre
     DNAT
     Destination
     Network
     Address
     Translation
   end note
   note bottom of Post
     SNAT or MASQUERADE
     Source
     Network
     Address
     Translation
   end note

Two NAT tricks in play:

* **DNAT at PREROUTING** -- "Mail addressed to host:8080? Actually
  deliver to container 172.17.0.2:80"
* **MASQUERADE at POSTROUTING** -- "Container talking to outside?
  Replace its private IP with my public IP"

Connection Tracking (conntrack)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The kernel remembers every connection in a table so reply packets are
automatically NATed back correctly. Like a coat check ticket -- you
don't need to explain yourself when you come back.

.. code-block:: bash

   cat /proc/net/nf_conntrack       # see live connection table
