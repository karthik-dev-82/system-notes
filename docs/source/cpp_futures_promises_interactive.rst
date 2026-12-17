Futures & Promises
==================

**Analogy:** a restaurant buzzer. You order (start the work), get a
buzzer (the future), and go do other things -- it lights up when the
food's ready. You only wait if you walk up to collect before it's done.

**Core idea:** the gentle entry into async C++. A future is a receipt
for a value you'll get later; a promise is the contract to provide it.
``std::async`` is the easy button that wires both up for you, without
touching ``std::thread`` or a mutex directly.

The Easy Way: ``std::async``
------------------------------------

.. code-block:: cpp

   #include <future>

   auto fut = std::async([]{ return 6 * 7; });  // starts work (maybe on a new thread)
   // ... do other stuff ...
   int answer = fut.get();   // blocks ONLY here, and only if not ready yet -> 42

``get()`` is the only place blocking can happen. Everything before it
runs free.

The Vocabulary
------------------

.. list-table::
   :header-rows: 1
   :widths: 22 30 48

   * - Thing
     - Role
     - Analogy
   * - ``std::future``
     - holds the result you'll receive
     - the buzzer
   * - ``std::promise``
     - the producer's end; sets the value
     - a signed contract
   * - ``std::async``
     - easiest way to launch async work
     - a delivery service
   * - ``get()``
     - wait (if needed) and take the value
     - pick up the order
   * - ``wait_for()``
     - wait with a timeout
     - "give it 5 minutes"

The promise writes once, the future reads once, through a shared
one-time channel.

Play With It
------------------

Both launch policies below run the exact rules described in this page
-- a real discrete-time simulation, not an animation timed to look
right.

.. raw:: html
   :file: _static/cpp_futures_promises_widget.html

Things to Try
--------------

* Press **+ Add async task** and **Advance 1 Tick**: does the work start immediately?
* Add a deferred task and advance: when does it actually run?
* Mix several of each and press **Auto-tick** to see which finish first, and where blocking can happen (only at get()).

Run Many in Parallel
------------------------

.. code-block:: cpp

   std::vector<std::future<int>> futs;
   for (int i = 1; i <= 5; ++i)
       futs.push_back(std::async(square, i));   // 5 tasks at once
   for (auto& f : futs)
       std::cout << f.get() << " ";              // collect results

Gotchas
------------

.. code-block:: cpp

   auto fut = std::async(calc);
   int a = fut.get();   // OK
   int b = fut.get();   // throws std::future_error -- the value was
                         // already moved out; the future is now invalid

``get()`` works once. The value moves out; calling it again throws.

Launch policy matters:

.. code-block:: cpp

   std::async(std::launch::async, work);     // forces a new thread
   std::async(std::launch::deferred, work);  // lazy -- runs on get(), same thread
   std::async(work);                         // implementation chooses -> can surprise you

If you actually want parallelism, pass ``std::launch::async``
explicitly.

A discarded ``std::async`` future blocks in its destructor -- the
returned future's destructor waits for the task to finish. "Fire and
forget" doesn't actually forget; it just moves the wait from ``get()``
to the closing brace. Don't ignore the return value expecting true
fire-and-forget.

.. note::
   There's a second, sneakier gotcha the widget above makes easy to
   trigger and easy to miss in prose: a ``std::launch::deferred``
   future that gets destroyed *before* anything ever calls ``get()``
   or ``wait()`` on it **never runs its work at all** -- not delayed,
   not queued behind something else, simply never executed. The
   deferred policy only runs the function the instant something
   actually asks for the result; if nothing ever does, nothing ever
   happens. This is real, documented ``std::async`` behavior, not an
   edge case invented for this page.

When NOT To
------------------

* You need fine control over threads, scheduling, or shared state --
  use threads and a mutex directly (see
  :doc:`threads_processes_synchronization`).
* The work is trivially fast -- ``async``'s overhead isn't worth it.

Remember
------------

#. Future = receipt; promise = the contract to fill it.
#. ``std::async`` is the easiest start.
#. ``get()`` blocks only when you call it -- and only once.
#. Pass ``std::launch::async`` if you truly want a separate thread.
#. Don't ignore the returned future -- its destructor may block, and a
   discarded *deferred* future may simply never run at all.
#. This is "easy async"; threads (:doc:`threads_processes_synchronization`)
   are the manual-control version.

See Also
-------------

* :doc:`cpp_coroutines_interactive`: suspendable functions
