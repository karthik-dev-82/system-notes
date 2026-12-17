Kernel Networking: Inspection Tools
===================================

Part of the :doc:`kernel_networking_docker_internals` guide: netstat/ss and tcpdump, the tools for seeing what the network stack is doing.

5. Inspection Tools
------------------------

netstat (or modern ss) -- "Who's on the phone?"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Shows current network connections, listening ports, and which process
owns them.

.. code-block:: bash

   netstat -tulnp      # TCP/UDP listening ports with PID
   ss -tulnp           # modern, faster equivalent

**Analogy:** a list of every phone line in the building -- which
extensions are active, who's calling whom, and which employee is on the
line.

Common columns:

* **Proto** -- TCP or UDP
* **Local Address** -- your side
* **Foreign Address** -- the other side
* **State** -- ``LISTEN``, ``ESTABLISHED``, ``TIME_WAIT``
* **PID/Program** -- which process

tcpdump -- "Wiretap the post office"
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Captures actual packets going through a network interface. Shows the
real letters being delivered.

.. code-block:: bash

   tcpdump -i eth0                    # watch eth0
   tcpdump -i any port 80             # only HTTP traffic
   tcpdump -i docker0 -nn             # watch container traffic
   tcpdump -w capture.pcap            # save for Wireshark

**Analogy:** standing at the post office sorting room and reading every
envelope as it passes through.

Quick comparison:

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 40 40

   * - Tool
     - What it shows
     - Analogy
   * - ``netstat``/``ss``
     - Connection state (snapshot)
     - Phone directory
   * - ``tcpdump``
     - Actual packets (live stream)
     - Wiretap
