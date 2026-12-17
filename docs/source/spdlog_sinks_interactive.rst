spdlog Level-Filtering Cascade
==============================

Each sink having "its own pattern and level" is easy to read past in
the sprinkler analogy, but it's a real, two-stage gate: a log call is
checked against the *logger's* level first -- if it doesn't clear that
bar, no sink is ever consulted at all, no matter how permissive it is
-- and only past that does each attached sink check the message again
against its *own* level, completely independently of every other sink.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Logger**
     - The object your code logs through
     - A radio host
   * - **Sink**
     - A destination that emits log messages, such as console or file
     - A speaker or a tape recorder
   * - **Level**
     - How severe a message is; messages below a threshold are dropped
     - A volume filter
   * - **Two-stage gate**
     - The logger's level is checked first, then each sink checks its own
     - A security door and then a room door

Play With It
------------------

One logger, two sinks (console and file), matching this page's own
Quick Start Template defaults. Fire a log call at any level and watch
which sinks actually emit it. Change the logger's level and watch both
sinks go silent together; change just one sink's level and watch the
two feeds start disagreeing about the exact same call.

.. raw:: html
   :file: _static/spdlog_sinks_widget.html

See :doc:`spdlog_sinks_architecture` for the full write-up this widget
is built from, including the rotating file sink mechanism this widget
doesn't cover.

Things to Try
--------------

* Fire a log call at every level and watch which sinks emit it.
* Raise the logger's level and see both sinks go quiet together.
* Change just one sink's level and watch the two feeds disagree about the same call.

Remember
------------

#. A message must pass two gates: the logger's level first, then each sink's own level.
#. A sink is a destination such as the console or a file.
#. So a sink can only show messages the logger already let through.

