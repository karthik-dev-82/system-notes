TCP Congestion Control: Play With It
==========================================

.. raw:: html

   <style>
     div.document {
       background: #eef1ee;
       color: #1c231d;
       font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
       line-height: 1.68;
       font-size: 17px;
       border: 1px solid #cdd6cc;
       border-radius: 4px;
       padding: 40px 48px 48px;
       margin: 12px 0 24px;
     }
     div.document h1 {
       font-family: inherit;
       font-weight: 400;
       font-size: 2.4rem;
       line-height: 1.12;
       color: #1c231d;
       border-bottom: 1px solid #cdd6cc;
       padding-bottom: 18px;
       margin: 0 0 30px;
     }
     div.document h2 {
       font-family: inherit;
       font-weight: 400;
       font-style: italic;
       font-size: 1.5rem;
       color: #1c231d;
       margin: 44px 0 10px;
       padding-top: 26px;
       border-top: 1px solid #cdd6cc;
     }
     div.document h2:first-of-type { border-top: none; padding-top: 0; margin-top: 30px; }
     div.document h3 {
       font-family: inherit;
       font-weight: 700;
       font-style: normal;
       font-size: 1.14rem;
       color: #7a2f3d;
       margin: 26px 0 8px;
     }
     div.document .headerlink {
       color: #5c675d;
       opacity: 0.5;
       text-decoration: none;
       font-size: 0.7em;
       margin-left: 8px;
     }
     div.document .headerlink:hover { opacity: 1; }
     div.document p { margin: 0 0 17px; }
     div.document strong { color: #1c231d; font-weight: 700; }
     div.document a { color: #7a2f3d; text-decoration: underline; text-decoration-color: #7a2f3d55; text-underline-offset: 2px; }
     div.document a:hover { text-decoration-color: #7a2f3d; }
     div.document ul, div.document ol { margin: 0 0 17px; padding-left: 26px; }
     div.document li { margin-bottom: 7px; }
     div.document hr { border: none; border-top: 1px solid #cdd6cc; margin: 40px 0; }

     div.document code.docutils.literal {
       font-family: ui-monospace, "SF Mono", Menlo, monospace;
       font-size: 0.86em;
       background: #f2f0ea;
       border: 1px solid #d8d4c8;
       color: #4a2f14;
       padding: 1px 5px;
       border-radius: 2px;
     }

     div.document div.highlight {
       background: #f2f0ea;
       border: 1px solid #d8d4c8;
       border-left: 3px solid #7a2f3d;
       border-radius: 0;
       padding: 14px 18px;
       margin: 4px 0 22px;
       overflow-x: auto;
     }
     div.document div.highlight pre {
       background: transparent;
       color: #2a2a24;
       font-family: ui-monospace, "SF Mono", Menlo, monospace;
       font-size: 0.86rem;
       line-height: 1.6;
       margin: 0;
     }
     div.document .highlight .c1 { color: #7a7266; font-style: italic; }
     div.document .highlight .k, div.document .highlight .kn, div.document .highlight .nb { color: #3d5c3d; font-weight: 600; }
     div.document .highlight .s1, div.document .highlight .s2 { color: #7a2f3d; }
     div.document .highlight .gp, div.document .highlight .gh { color: #7a2f3d; font-weight: 700; }
     div.document .highlight .nv, div.document .highlight .ss,
     div.document .highlight .vc, div.document .highlight .vg,
     div.document .highlight .vi, div.document .highlight .vm { color: #4a4470; }
     div.document .highlight .o, div.document .highlight .go { color: #6a6a5e; }

     div.document table.docutils {
       width: 100%;
       border-collapse: collapse;
       background: #ffffff;
       border: 1px solid #cdd6cc;
       margin: 6px 0 24px;
       font-size: 0.92rem;
       font-family: -apple-system, "Segoe UI", sans-serif;
     }
     div.document table.docutils th.head {
       text-align: left;
       padding: 9px 14px;
       font-size: 0.72rem;
       letter-spacing: 0.06em;
       text-transform: uppercase;
       color: #7a2f3d;
       border-bottom: 2px solid #7a2f3d;
       font-weight: 700;
     }
     div.document table.docutils td {
       padding: 9px 14px;
       border-bottom: 1px solid #cdd6cc;
       vertical-align: top;
     }
     div.document table.docutils tr.row-even { background: #f7f6f2; }
     div.document table.docutils tr.row-odd { background: transparent; }
     div.document table.docutils tr:last-child td { border-bottom: none; }

     div.document p.plantuml { text-align: center; margin: 30px 0; }
     div.document p.plantuml img {
       max-width: 100%;
       height: auto;
       background: #ffffff;
       border: 1px solid #cdd6cc;
       padding: 20px;
     }
   </style>

TCP has to answer a hard question on every connection: how much data
can I have in flight at once, on a network whose actual capacity I
can't directly measure? Send too little and you waste the link. Send
too much and you cause the very packet loss you're trying to avoid.

The answer is the **congestion window** (``cwnd``) -- roughly, how
many unacknowledged segments the sender is allowed to have in flight
at once. TCP grows it when things are going well and shrinks it when
they're not, using a small set of rules formalized in RFC 5681. See
:doc:`tcp_udp_interactive` for how TCP's reliability guarantees work
first, if you haven't already -- congestion control decides *how
fast* TCP sends; retransmission is what it does when something goes
wrong along the way.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **cwnd**
     - Congestion window: how many unacknowledged segments the sender may have in flight
     - The number of cars allowed on the road at once
   * - **ssthresh**
     - The slow-start threshold: where growth switches from doubling to gentle
     - The speed sign where you ease off the accelerator
   * - **RTT**
     - Round-trip time: how long a segment and its reply take
     - One lap there and back
   * - **Slow start**
     - The opening phase where cwnd doubles each RTT
     - Starting small and doubling to find the limit
   * - **Congestion avoidance**
     - The phase after ssthresh where cwnd grows by 1 segment per RTT
     - Creeping up once you are near the limit
   * - **Duplicate ACK**
     - Repeated acknowledgments for the same segment, a hint that a later one was lost
     - The receiver saying "still waiting for number 5" again and again

Play With It
------------------

Set a loss rate, hit play, and watch ``cwnd`` actually move through
slow start, congestion avoidance, and recovery -- the graph, the
event log, and the "cars on the highway" panel are all driven by the
same simulation step, so what you read in the log is exactly what you
see plotted.

.. raw:: html
   :file: _static/tcp_congestion_widget.html

Things to Try
--------------

* Set loss to 0% and press **Play**: watch cwnd double, then switch to +1 per RTT once it reaches ssthresh.
* Raise loss to about 5% and play again. Find a loss event and read the log: does it trigger fast retransmit or a timeout?
* Use **Step +1 RTT** around a loss to see exactly what happens to cwnd and ssthresh in that one step.
* Push loss high and watch cwnd collapse to 1 more often. Why is a small window worse at recovering from loss? (the page explains the duplicate-ACK reason).

The Four Phases
------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 35 20 25

   * - Phase
     - What happens
     - Growth
     - Trigger
   * - Slow Start
     - Probe for the network's capacity fast, starting small
     - Doubles every RTT (1 → 2 → 4 → 8 → ...)
     - Connection start, or after a timeout
   * - Congestion Avoidance
     - Ease up once near the last known limit (``ssthresh``)
     - +1 segment per RTT
     - ``cwnd`` reaches ``ssthresh``
   * - Fast Retransmit
     - React to a loss immediately instead of waiting
     - ``cwnd`` and ``ssthresh`` both drop to half the pre-loss ``cwnd``
     - 3 duplicate ACKs (enough packets were in flight to generate them)
   * - Timeout
     - The heaviest response -- assume the network is in real trouble
     - ``cwnd`` collapses to 1, restart slow start
     - No ACK at all before the retransmission timer expires

Why fast retransmit and timeout react so differently comes down to
one thing: fast retransmit only works if there were enough packets
already in flight *after* the lost one to generate 3 duplicate ACKs
about it. With a small window, there often aren't -- so a timeout,
the slower and much more punishing recovery path, is the only option
left. That's a real reason to care about keeping ``cwnd`` from
collapsing too small, and it's exactly the branch the widget above
simulates (using ``cwnd >= 4`` as the cutoff for "enough packets in
flight").

Worked Example: One Download, Start to Finish
--------------------------------------------------------

Watch a single connection move through all four phases in order.

The connection opens and ``cwnd`` starts small, doubling every round
trip: 1, 2, 4, 8, 16 segments -- slow start, growing fast because the
sender has no idea yet how much room the network actually has. Say
the real capacity turns out to be around 20 segments; ``ssthresh``
gets set near there, and once ``cwnd`` reaches it, growth drops to +1
per round trip: 17, 18, 19, 20 -- congestion avoidance, easing off
because overshooting from here is expensive.

A little further in, one segment is lost -- maybe another device on
the same link briefly saturated it. Three duplicate ACKs arrive for
that segment almost immediately (there was plenty already in flight to
generate them), so the sender doesn't wait for a timeout: it resends
the lost segment and halves ``cwnd`` in the same move -- fast
retransmit, landing back around 10. Growth resumes the same +1-per-RTT
climb from there, the same story as before, just from a lower floor.

If instead that same loss had happened right at the start of a small
burst, with nothing in flight behind it to generate duplicate ACKs,
the sender would have had no early warning at all -- it would sit
waiting out the full retransmission timer and then collapse ``cwnd``
all the way back to 1, restarting slow start from scratch. Same lost
segment, same network, a much heavier recovery -- purely because there
wasn't enough evidence in flight to catch it early.

What This Model Leaves Out
------------------------------------

The classic doubling/halving picture above describes real TCP Reno
and NewReno accurately -- it's not a toy simplification of the
algorithm, it's *an* actual congestion-control algorithm, once (and in
places, still) widely deployed. But it isn't the only one, and a few
details are worth knowing if you're going past the mental model:

* **Linux's default congestion control since kernel 2.6.19 is CUBIC**,
  not Reno. CUBIC grows ``cwnd`` along a cubic function of time since
  the last loss event rather than a strict AIMD line, and it backs off
  less aggressively -- which matters a lot on high-bandwidth,
  high-latency links where Reno-style AIMD recovers too slowly to use
  the available capacity.
* **Google's BBR doesn't use loss as its primary signal at all.** It
  continuously models the bottleneck bandwidth and round-trip time and
  paces sending against that estimate, rather than growing until
  something breaks and backing off when it does.
* **Modern slow start doesn't actually start at cwnd = 1 segment.**
  RFC 6928 raised the typical initial window to around 10 segments,
  specifically so short connections (which is most of them) finish in
  fewer round trips.
* **Real TCP typically uses SACK** (Selective Acknowledgment) rather
  than plain cumulative duplicate ACKs, so the sender learns exactly
  which segments are missing instead of only "still waiting for the
  oldest unacknowledged one."
* **Congestion control is not flow control.** ``cwnd`` is the
  sender's own estimate of what the *network* can handle. The
  receiver separately advertises a window (``rwnd``) representing what
  *it* can handle -- its available buffer space. The amount actually
  in flight at any moment is ``min(cwnd, rwnd)``. This page is only
  about the ``cwnd`` half.

Key Takeaways
------------------

* TCP starts cautiously and speeds up fast (**slow start**, doubling)
  because probing quickly is cheap when you're far below capacity.
* Once it's near the last known limit, it slows its growth to a crawl
  (**congestion avoidance**, +1 per RTT) because now overshooting is
  expensive.
* It reacts to trouble in two different ways depending on how much
  evidence it has: a fast, moderate correction (**fast retransmit** --
  halve and keep going) when there's enough in-flight data to detect
  the loss quickly, or a slow, drastic one (**timeout** -- collapse to
  1 and start over) when there isn't.
* This whole dance exists so that thousands of independent connections
  sharing one link can all back off when it's crowded and speed back
  up when it's not -- without any of them talking to each other.
