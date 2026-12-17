Idempotency & Delivery Semantics
================================

A producer sends a message. The consumer might run its handler zero
times, once, or several times -- and the business effect that handler
has (charging a card, sending an email, decrementing stock) might get
applied a different number of times than the handler even ran. Getting
these numbers to match is what "idempotency" and "delivery semantics"
are actually about, underneath the vocabulary.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **At-most-once**
     - Send once, never retry. A lost message is gone
     - Posting a letter with no tracking
   * - **At-least-once**
     - Retry until acknowledged. The message may arrive more than once
     - Ringing until someone answers
   * - **Ack**
     - An acknowledgment sent back to say the message arrived
     - A delivery receipt
   * - **Idempotency key**
     - A unique id sent with a message so the consumer can recognise repeats and skip reapplying the effect
     - A cheque number that stops a cheque being cashed twice
   * - **Delivery vs effect**
     - How many times the handler ran versus how many times the business action was applied
     - The doorbell rang twice, the parcel was signed for once
   * - **Effectively-once**
     - At-least-once delivery plus idempotent processing, which gives the effect of exactly-once
     - A lift button pressed twice: the lift still comes once

The Three Delivery Guarantees
------------------------------------

**At-most-once:** the producer sends once and never retries. If the
message is lost in transit, it's gone -- simple, but the only policy
that can silently drop a message.

**At-least-once:** the producer retries until it gets an
acknowledgment. This guarantees the message eventually arrives (given
enough retries), but introduces a new failure mode: if the message
*was* delivered and processed, but the **ack** got lost on the way
back, the producer has no way to tell that apart from the original
message never arriving -- so it retries, and the consumer sees the
same logical message twice.

**Exactly-once:** doesn't actually exist as a delivery guarantee. This
is a known, provable result (it reduces to the `Two Generals Problem
<https://en.wikipedia.org/wiki/Two_Generals%27_Problem>`_ -- no amount
of acking over an unreliable channel lets two parties both become
certain the other received the final message). What real systems
achieve instead is **at-least-once delivery plus idempotent
processing**, which produces the same observable effect as
exactly-once -- the message might physically arrive more than once,
but its effect is applied only once. This is usually called
"effectively-once."

Play With It
------------------

.. raw:: html
   :file: _static/delivery_semantics_widget.html

The widget tracks two separate numbers per policy on purpose:
**deliveries** (how many times the consumer's handler ran at all) and
**effects** (how many times the actual business logic -- the charge,
the email, the stock decrement -- fired). Click **Force Ack-Loss
Demo** for a guaranteed, deterministic example: the message is
delivered and its ack is lost, so the producer retries and the message
is delivered a second time. Watch what each column does with that
second delivery.

Things to Try
--------------

* Press **Force Ack-Loss Demo** and watch what each of the three columns does with the second delivery.
* Press **Send 20-Message Storm** and compare deliveries and effects for each column.
* In which column can deliveries climb past 1 while effects stay at 1? Why?
* Use **Reset**, press **Send 1 Message** a few times and see whether at-most-once ever loses one.

Why Deliveries and Effects Are Different Numbers
--------------------------------------------------------------

**At-Most-Once** never retries, so deliveries and effects are always
equal -- the only thing that can go wrong is both landing at zero.

**At-Least-Once (naive)** also keeps deliveries and effects equal to
each other, but for the opposite reason: the consumer has no memory of
what it's already processed, so it reapplies the effect on *every*
delivery. A duplicate delivery is automatically a duplicate effect --
a duplicate charge, a duplicate email, a duplicate stock decrement.

**At-Least-Once + Idempotency Key** is the only column where the two
numbers can legitimately diverge: deliveries can climb past 1 (the
transport-level duplicate still happens -- the ack still gets lost,
the producer still retries), but effects stays at 1, because the
consumer recognizes the repeated idempotency key and skips reapplying
the effect while still returning success. The duplicate delivery is
real; the duplicate effect is the thing that's actually prevented.

How This Shows Up in Kafka
---------------------------------

:doc:`kafka_topic_interactive` already covers partitions, consumer
groups, and offsets -- this page's mechanism is exactly what those
offsets are for, from two different angles:

* **Producer side:** Kafka's *idempotent producer* setting attaches a
  producer ID and a per-partition sequence number to every message.
  If a producer retries a send (because it never saw the broker's
  ack), the broker recognizes the repeated sequence number and drops
  the duplicate write to the log -- the idempotency-key pattern above,
  implemented by the broker instead of by hand.
* **Consumer side:** *when* a consumer commits its offset relative to
  processing is a direct choice between at-most-once and at-least-once
  risk. Commit the offset **before** processing and then crash mid-work,
  and that message is skipped forever on restart (at-most-once risk).
  Commit **after** processing and crash mid-work, and the same message
  gets reprocessed on restart (at-least-once risk) -- which is exactly
  why consumer-side handlers that matter are written to be idempotent
  in the first place.

Remember
------------

#. True exactly-once *delivery* isn't achievable over an unreliable
   network -- what's achievable is at-least-once delivery plus an
   idempotent consumer, which looks like exactly-once from the outside.
#. Track deliveries and effects as separate numbers. A duplicate
   delivery is expected and harmless under at-least-once; a duplicate
   *effect* is the actual bug.
#. The idempotency key has to be generated once per logical attempt
   and resent unchanged on every retry of that attempt -- a new key
   per retry defeats the entire mechanism.

See Also
--------------

:doc:`kafka_topic_interactive` for the real system (offsets, consumer
groups, idempotent producer) that this page's mechanism is drawn from.
:doc:`rest_vs_rpc_interactive` for the same idempotency-key idea
applied at the HTTP client-retry layer instead of the message-broker
layer. :doc:`architectural_patterns` for where event-driven delivery
guarantees like these actually sit in a larger system.
