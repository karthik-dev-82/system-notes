ADAM-6052
=========

The ADAM-6052 is a small box that sits between machinery and a
computer network. On one side, wires from switches, sensors and lamps
screw into it. On the other side, one Ethernet cable plugs in. That
lets a computer far away **see** whether something is on or off,
**count** how many times it pulsed, and **switch** things on or off.
It has 8 pins for listening (inputs) and 8 pins for acting (outputs).

The poster below goes in order, from the box itself outward: the
module, how an input is wired, what an input can do, counting a
spinning wheel, driving a load, the network, a full worked example
(a park-brake signal reaching both a dashboard and a lamp), and
cleaning up a bouncing switch. Every picture is clickable, and every
panel has a plain-words explanation underneath.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **ADAM-6052**
     - A commercially available GPIO module that exposes its inputs and outputs over Modbus TCP
     - A remote control panel you reach over the network
   * - **GPIO**
     - General-purpose input/output: pins that can be read or driven
     - A row of switches and lamps
   * - **Modbus TCP**
     - The protocol a computer uses to read inputs and write outputs on the module over Ethernet
     - The language the remote panel speaks
   * - **Input**
     - A pin that listens: a switch or sensor on or off state
     - A doorbell the box listens to
   * - **Output**
     - A pin that acts: switching a lamp or load on or off
     - A hand that flips a switch
   * - **Pulse counting**
     - Counting how many times an input pulsed, such as a spinning wheel
     - A tally counter
   * - **Bouncing switch**
     - A mechanical switch that flickers on and off for a moment when pressed
     - A ball that bounces before settling
   * - **Ethernet**
     - The single network cable linking the box to a computer
     - The one road out of the box

Play With It
------------------

.. raw:: html

   <iframe id="adamPoster" src="_static/adam_6052_poster.html"
           title="ADAM-6052 illustrated poster"
           style="width:100%; height:3000px; border:1px solid #cdd6cc; border-radius:4px; background:#ffffff;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('adamPoster');
     if (f && e.source === f.contentWindow && e.data && e.data.adamPosterHeight) {
       f.style.height = (e.data.adamPosterHeight + 4) + 'px';
     }
   });
   </script>

The poster is also available on its own page:
`open the poster in a full window <_static/adam_6052_poster.html>`__.

Things to Try
--------------

* Scroll the poster and click **Close the switch** to see an input change.
* Click **Turn output on** and follow what the output does.
* Open the park-brake example with **Apply the park brake** and follow the signal to both the dashboard and the lamp.
* Try **Lockout timer** to see how a bouncing switch is cleaned up.

The Questions Beginners Hit First
-----------------------------------------

**Does an input switching change an output?** No. An input and an
output are independent. An input changing updates the module's input
light and its stored value, which anything on the network can read. An
output only turns on when something tells it to: software sends a
command, a rule inside the module does it, or the module's
peer-to-peer feature passes an input to another ADAM's output.

**How does a dashboard get a signal?** Over Ethernet, not through an
output. The dashboard reads the input's value using Modbus TCP, or the
module publishes it as an MQTT message. An "output" here means a
physical pin that switches power to a load such as a lamp or a buzzer.

**What is the difference between dry and wet contact?** A dry contact
is a plain switch that carries no voltage of its own; open reads 1 and
closed to ground reads 0. A wet contact is a wire that already carries
voltage from a powered sensor; 10 to 30 volts reads 1 and 0 to 3 volts
reads 0. The module does not promise a correct reading between 3 and
10 volts.

**What does "source type" mean for an output?** When the output turns
on, the pin pushes voltage out, and the load connects from that pin to
ground. The opposite design, sink type, connects the load to ground
instead. Mixing the two up is a common wiring mistake.

What Is Not Confirmed
---------------------------

The module figures come from search results quoting an ADAM-6052
datasheet copy and distributor listings, not from Advantech's own PDF,
and several listings are for the ADAM-6052-D variant. Confirm against
the datasheet for your exact unit. Also not confirmed: whether the
inputs have a configurable filter, the exact steps to set up a rule or
a peer-to-peer mapping, and where the output power supply connects.

Remember
------------

#. An input listens and an output acts. They are separate, and nothing
   copies one to the other unless you set that up.
#. Data reaches a dashboard over Ethernet, not through an output pin.
#. Every input can be a plain on/off input, a counter, or a frequency
   input, up to 3 kHz (3,000 pulses per second).
#. A switch with moving contacts bounces. A debounce wait must be
   longer than the bounce, or one push counts as several.

See Also
--------------

:doc:`can_arbitration_interactive` for another hardware-level
mechanism from the same corner of embedded systems.
:doc:`watchdog_timer_interactive` for how a controller recovers when
it stops responding. :doc:`tcp_udp_interactive` for the TCP that
Modbus TCP runs on top of.
