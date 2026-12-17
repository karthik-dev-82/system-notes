C++20 Coroutines
================

**Analogy:** a bookmark in a function. A normal function reads the
book cover to cover with no stopping; a coroutine can place a bookmark
(pause), let other code run, then resume exactly where it left off.

**Core idea:** functions that can suspend and resume. They let async
code read top-to-bottom like normal code, and let you produce values
lazily, one at a time.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Coroutine**
     - A function that can suspend and resume where it left off
     - A bookmark in a book
   * - **co_await**
     - Suspend until something is ready, then resume
     - Waiting at the counter, saving your place
   * - **co_yield**
     - Produce one value and suspend
     - A vending machine dispensing one item
   * - **co_return**
     - Finish and optionally return a value
     - The final answer
   * - **Generator**
     - A coroutine that yields values one at a time on request
     - Take-a-number dispenser
   * - **Lazy**
     - Nothing is computed until the next value is asked for
     - Cooking only when ordered

The Three Keywords
------------------------

Any function using one of these is a coroutine:

.. code-block:: cpp

   co_await   // suspend until something is ready, then resume
   co_yield   // produce one value and suspend (for generators)
   co_return  // finish and optionally return a value

Generator: Values on Demand
-----------------------------------

**Analogy:** a vending machine -- each call dispenses one item.

.. code-block:: cpp

   Generator<int> getNumbers() {
       for (int i = 0; i < 5; ++i)
           co_yield i;        // hand out i, pause, resume on next request
   }

   for (int n : getNumbers())  // 0 1 2 3 4, computed one at a time
       std::cout << n << " ";

Nothing is computed until you ask for the next value -- lazy,
low-memory.

Async Without Callback Hell
-----------------------------------

.. code-block:: cpp

   // traditional callbacks nest into a pyramid
   fetch([](auto a){ process(a, [](auto b){ save(b, [](auto c){ /*...*/ }); }); });

   // a coroutine reads like synchronous code
   Task<int> work() {
       auto a = co_await fetch();
       auto b = co_await process(a);
       co_return b;
   }

Play With It
------------------

Both tabs below are driven by real JS generator functions (the same
suspend/resume primitive C++20 coroutines use under the hood) rather
than a hand-timed animation. Tab 1 makes laziness measurable --
"computed" never runs ahead of "pulled". Tab 2 proves the more
surprising claim: a coroutine awaiting something slow does not block
its siblings from making their own progress on the same scheduler.

.. raw:: html
   :file: _static/cpp_coroutines_widget.html

Things to Try
--------------

* Tab 1: press **Pull next value** and see "computed" never run ahead of "pulled". Then **Pull 5 at once**.
* Tab 2: use **Advance 1 Tick** and watch a coroutine awaiting something slow without blocking its siblings.
* Press **Auto-run** and compare how the siblings finish.

The Honest Caveat
------------------------

C++20 gives you the keywords but not ready-made ``Generator`` /
``Task`` types -- you (or a library) must supply a ``promise_type``
that defines the coroutine's behavior: when it suspends, what the
caller receives, how values are yielded. It's powerful but the
plumbing is genuinely advanced. In practice, lean on a library (e.g.
``cppcoro``, or your framework's types) rather than writing the
machinery by hand.

Gotchas / When NOT To
------------------------------

* Don't reach for coroutines for simple synchronous code -- a plain
  function or loop is clearer and faster.
* Avoid them in hot loops -- there's a small state-machine overhead
  and a potential heap allocation for the coroutine frame.
* Capture lifetimes carefully -- a coroutine that outlives data it
  references dangles, just like a bad lambda capture.
* Needs a modern compiler with full C++20 support.

Remember
------------

#. Coroutines = pausable, resumable functions.
#. ``co_yield`` for lazy generators, ``co_await`` for readable async,
   ``co_return`` to finish.
#. They replace callback pyramids with straight-line code.
#. Efficient -- no thread per task -- but with a small per-frame cost.
#. C++20 gives keywords, not types -- use a library for
   ``Task``/``Generator``.
#. Skip them for simple synchronous code and hot loops.

See Also
--------------

:doc:`cpp_futures_promises_interactive` for the simpler, non-coroutine
way to get an async result back when you don't need to suspend
mid-function. :doc:`python_coroutines_interactive` and
:doc:`python_generators_interactive` for the same two mechanisms
(suspend/resume scheduling, lazy value production) in a language where
they're not new keywords bolted onto the type system, but native from
the start.
