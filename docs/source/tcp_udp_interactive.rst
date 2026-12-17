TCP vs. UDP
===========

TCP and UDP solve the same basic problem -- get data from one
computer to another -- with opposite priorities. TCP guarantees every
byte arrives, in order, even if that means waiting. UDP guarantees
nothing except that it tried once, immediately.

Both run on top of IP, and IP itself makes no delivery promises at
all -- packets can be dropped, duplicated, or reordered anywhere along
the path. TCP and UDP are two different answers to "given that,
what do we do about it?"

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Segment / datagram**
     - A chunk of data sent over TCP (segment) or UDP (datagram)
     - One parcel in a delivery
   * - **Handshake**
     - SYN, SYN-ACK, ACK: both sides agree a TCP connection exists and agree starting sequence numbers
     - Two people confirming "can you hear me?" before a phone call
   * - **ACK**
     - An acknowledgment: the receiver telling the sender what has arrived
     - A signed delivery receipt
   * - **Retransmit**
     - Sending a segment again because it was not acknowledged
     - Re-posting a letter you never got a reply to
   * - **Packet loss**
     - A packet dropped somewhere along the path. IP makes no delivery promise
     - A parcel that falls off the lorry

Play With It
------------------

Send the same 8 packets over a lossy link in both modes and watch
what actually happens -- the handshake, the retransmits, the gaps.

.. raw:: html
   :file: _static/tcp_udp_widget.html

Things to Try
--------------

* Pick **TCP**, leave loss at 20%, press **Send 8 Packets** and watch the retransmits fill every gap. Does every packet eventually arrive?
* Switch to **UDP** and send again at the same loss. Which packets never arrive, and does anything notice?
* Drag loss to 0% and compare the two modes: where does TCP still cost extra (hint: the handshake)?
* Raise loss to the maximum in both modes and see which one degrades gracefully and which one loses data.

What TCP Actually Does
------------------------------

* **Three-way handshake first.** SYN, SYN-ACK, ACK -- both sides
  agree the connection exists and agree on starting sequence numbers
  before any application data moves.
* **Every segment is numbered and acknowledged.** The receiver tells
  the sender what it has; the sender knows what still needs resending.
* **Lost data is retransmitted**, detected either by duplicate ACKs
  (fast retransmit) or by a retransmission timeout -- see
  :doc:`tcp_congestion_control_interactive` for exactly how TCP
  decides *how fast* to keep sending while all this is happening.
* **Delivered out of order gets reordered** before the application
  ever sees it.
* **Connection teardown** (FIN/ACK) closes things down cleanly.

None of that is free -- it costs round trips and, under loss, time.
That's the right trade for a file download, a web page, a bank
transfer, or anything where a missing byte is a real problem.

What UDP Actually Does
------------------------------

* **No handshake.** The first packet you send *is* the first data the
  other side might see.
* **No acknowledgments, no retransmission.** A dropped datagram is
  simply gone; UDP itself never finds out and never tells you.
* **No ordering guarantee.** Datagrams can arrive in a different order
  than you sent them, and UDP won't fix that either.
* **Minimal overhead.** The UDP header is 8 bytes, versus TCP's 20+;
  there's no connection state to track at all.

That's exactly right for a video call or a live stream: a dropped
frame from a second ago is *worthless* by the time a retransmit could
arrive, so paying the cost to recover it would only make the lag
worse. Skip it and move on. It's also why DNS defaults to UDP for
ordinary lookups -- a single small request/response doesn't need
connection setup at all, and if it's lost, the resolver just asks
again itself, at the application layer, if there's no answer within
its own timeout.

Quick Comparison
------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 35 40

   * - Feature
     - TCP
     - UDP
   * - Connection setup
     - Three-way handshake required
     - None -- send immediately
   * - Delivery guarantee
     - Every segment, retransmitted until acknowledged
     - Best-effort; lost datagrams are simply gone
   * - Ordering
     - Reassembled in order for the application
     - Delivered in whatever order it arrives
   * - Header overhead
     - 20+ bytes, connection state on both ends
     - 8 bytes, no state
   * - Typical uses
     - File transfer, web (HTTP), email, databases
     - Video/voice calls, live streaming, DNS, gaming

.. note::
   Neither protocol is "better" -- they're tuned for opposite failure
   modes. TCP treats *late* as acceptable and *wrong/missing* as not.
   UDP treats *late* as unacceptable and tolerates *missing*. Pick
   based on which failure your application can actually live with.

Remember
------------

#. TCP adds a handshake, acknowledgments and retransmits to give ordered, reliable delivery, at the cost of waiting.
#. UDP just sends; lost packets stay lost unless the application handles it.
#. Pick TCP when every byte must arrive, UDP when speed matters more than completeness.

See Also
-------------

* :doc:`docker_packet_journey_interactive`: where packets go inside a host
