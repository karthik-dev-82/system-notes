Multithreading: RAII Locking & std::scoped_lock
=======================================================

**Analogy:** a kitchen with several cooks. More cooks means faster --
but if two grab the same knife at once (shared data), you get chaos.
The whole game is coordinating access.

**Core idea:** run code in parallel with ``std::thread``. The danger
is shared mutable data: protect it with a mutex, and use a lock guard
(RAII!) so the lock always releases. The mechanics of race conditions,
semaphores, condition variables, and a manual step-through deadlock
demo already live on :doc:`threads_sync_interactive` -- this page
picks up specifically where that one leaves off: the RAII locking
*types* themselves, and the one mechanism that solves deadlock
structurally rather than by discipline.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Thread**
     - A separate line of execution within a program
     - An extra cook in the kitchen
   * - **Mutex**
     - A lock only one thread can hold at a time
     - A single knife
   * - **lock_guard / RAII lock**
     - A wrapper that locks on creation and unlocks at scope end
     - A knife holder that always returns the knife
   * - **scoped_lock**
     - Locks several mutexes together so lock order cannot cause a deadlock
     - Taking both knives in one move
   * - **Deadlock**
     - Threads each holding a lock the other needs
     - Two cooks each holding one knife, waiting for the other

Start a Thread
--------------------

.. code-block:: cpp

   #include <thread>

   std::thread t([]{ std::cout << "hello from a thread\n"; });
   t.join();   // wait for it to finish (or t.detach() to let it run free)

A thread must be ``join``\ ed or ``detach``\ ed before it's destroyed,
or the program terminates.

Protect Shared Data With a Mutex (via RAII)
--------------------------------------------------------

.. code-block:: cpp

   std::mutex m;
   int counter = 0;

   void bump() {
       std::lock_guard<std::mutex> lock(m);  // locks now, unlocks at scope end
       ++counter;                            // safe -- only one thread at a time
   }

``lock_guard`` is RAII: it unlocks on every exit path, so you can't
forget -- unlike manual ``m.lock()`` / ``m.unlock()``.

The Two Classic Bugs
--------------------------

**Race condition** -- unprotected shared data, results depend on
timing. **Deadlock** -- two threads each hold a lock the other wants:

.. code-block:: cpp

   // Thread 1 locks A then B; Thread 2 locks B then A -- opposite order
   void thread1() { std::lock_guard<std::mutex> l1(m1); std::lock_guard<std::mutex> l2(m2); }
   void thread2() { std::lock_guard<std::mutex> l1(m2); std::lock_guard<std::mutex> l2(m1); }

:doc:`threads_sync_interactive`'s own deadlock tab lets you step
through exactly this scenario by hand, and contrasts it against
*always acquiring locks in the same order everywhere* -- a real,
correct fix that costs nothing but discipline. The widget below covers
the other real fix: a type that removes the discipline requirement
entirely.

Play With It: Why ``std::scoped_lock`` Can't Deadlock
------------------------------------------------------------------

.. code-block:: cpp

   // Deadlock-free even though the two threads request opposite order
   void safe1() { std::scoped_lock lock(m1, m2); }
   void safe2() { std::scoped_lock lock(m2, m1); }

``std::scoped_lock`` (C++17) doesn't avoid deadlock by enforcing a
consistent order -- it avoids it *algorithmically*. Internally it locks
the first mutex, then *tries* the second with ``try_lock``. If that
fails, it releases the first mutex and retries from scratch. That one
willingness to let go under contention is the entire mechanism -- both
columns below run the identical click sequence against the same
opposite-order setup; only the retry behavior differs.

.. raw:: html
   :file: _static/cpp_scoped_lock_widget.html

Things to Try
--------------

* Press **Step Thread A** and **Step Thread B** alternately and watch each lock being taken.
* Press **Try to force a deadlock** and see why scoped_lock cannot deadlock the way two separate locks can.
* Press **Reset** and try different step orders: does the outcome ever change?

More Gotchas
------------------

.. code-block:: cpp

   // Holding a lock during slow work blocks everyone
   void bad() {
       std::lock_guard<std::mutex> lock(m);
       expensiveComputation();   // others wait the whole time
       shared = result;
   }
   // Do the slow part outside the lock instead
   void good() {
       auto r = expensiveComputation();   // no lock held
       std::lock_guard<std::mutex> lock(m);
       shared = r;                        // lock only the critical section
   }

* Keep critical sections tiny -- lock late, unlock early.
* Lock ordering: acquire multiple mutexes in a consistent order, *or*
  use ``scoped_lock``.
* For thread coordination ("wait until ready"), use a
  ``condition_variable`` with ``unique_lock`` -- see
  :doc:`threads_sync_interactive`'s condition-variable tab for the
  busy-wait-vs-notify comparison.

When NOT To
------------------

* The work is simple async with a result -- ``std::async`` and futures
  (:doc:`cpp_futures_promises_interactive`) are easier and safer.
* The data isn't actually shared, or is read-only -- no locks needed.

Remember
------------

#. ``std::thread`` runs code in parallel; always ``join`` or
   ``detach``.
#. Protect shared mutable data with a mutex.
#. Use ``lock_guard`` / ``scoped_lock`` (RAII) -- never manual
   lock/unlock.
#. Race condition = unprotected shared data; deadlock = bad lock
   ordering, or no fallback when ordering can't be guaranteed.
#. Keep critical sections tiny; lock late, unlock early.
#. ``scoped_lock`` solves multi-mutex deadlock structurally --
   ``try_lock`` the rest, release everything and retry on failure --
   so it doesn't need every caller to agree on an order.

See Also
--------------

:doc:`threads_sync_interactive` for the interactive race-condition,
semaphore, condition-variable, and manual deadlock step-through this
page deliberately doesn't repeat. :doc:`cpp_futures_promises_interactive`
for the higher-level, easier-to-reach-for alternative when you just
need a result back, not fine-grained thread control.
