Priority Inversion
==================

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Priority**
     - How important the scheduler considers a task, higher runs first
     - Who gets served first at a counter
   * - **Preemption**
     - The scheduler forcibly pausing a task to run a higher-priority one
     - An ambulance forcing you to pull over
   * - **Mutex**
     - A lock only one task can hold at a time
     - A single café toilet key
   * - **Critical section**
     - The code that runs while holding the lock
     - The time you spend inside with the key
   * - **Priority inversion**
     - A high-priority task blocked while lower-priority work runs
     - The VIP stuck behind a queue of unrelated visitors
   * - **Priority inheritance**
     - The lock holder temporarily borrowing the blocked task's priority so it can finish quickly
     - Handing the key holder a fast-pass until they are done
   * - **RTOS**
     - Real-time operating system, as used on the rover in the page's example
     - An operating system that must meet deadlines

The Building Blocks First
--------------------------------

Priority inversion only makes sense once two other embedded-systems
ideas are in place:

* **Preemption**: the scheduler can forcibly pause a running task to
  give the CPU to a higher-priority one, without asking permission --
  like an ambulance behind you on the road. You don't finish your
  turn first; you pull over immediately.
* **Mutex**: a lock that only one task can hold at a time, protecting
  a piece of shared data or hardware the same way a single café toilet
  key does -- whoever has the key is inside, everyone else waits.

Put those two together and something surprising falls out: a
*low*-priority task holding a mutex can end up blocking a
*high*-priority task for far longer than the high-priority task's own
importance should ever allow.

What Actually Goes Wrong
--------------------------------

* A **low-priority** task acquires a mutex and starts its critical
  section.
* A **high-priority** task arrives, needs the same mutex, and blocks.
  So far, expected -- the mutex is doing its job.
* A **medium-priority** task arrives. It has nothing to do with the
  mutex at all. But because it outranks the low-priority task, the
  scheduler preempts the low-priority task to run it.
* The low-priority task never gets the CPU back long enough to finish
  its critical section and release the mutex. The high-priority task
  -- despite being the most important task in the entire system --
  waits for however long the medium-priority work takes. Its priority
  has effectively been inverted to the *lowest* in the system.

This crashed NASA's **Mars Pathfinder** rover on the Martian surface
in 1997: a low-priority bus management task, a high-priority bus
scheduler task, and a medium-priority communications task, in exactly
this configuration. The rover kept hitting a watchdog timeout and
resetting itself. The fix -- enabling priority inheritance, a feature
already present but switched off in the rover's RTOS -- was uplinked
to Mars and resolved it remotely.

Play With It
------------------

Toggle priority inheritance on and off, then drag the medium-priority
task's workload up and down. With inheritance **off**, watch
BusScheduler's completion tick grow right along with how much
unrelated work CommsTask has to do. With inheritance **on**, watch it
stay exactly where it is across that entire workload range -- verified
here by rerunning this exact scenario at every value the slider
allows, not just one anecdotal setting. (That invariance is specific
to workload on the *already-blocked* path; a medium-priority task
that delays BusScheduler *before* it ever reaches the mutex isn't
something priority inheritance protects against, since inheritance
only ever helps once a lower-priority task is actually holding the
contested lock.)

.. raw:: html
   :file: _static/priority_inversion_widget.html

Things to Try
--------------

* Set inheritance **OFF (the bug)** and drag the medium-priority workload up and down. Watch BusScheduler's completion tick grow.
* Switch to **ON (the fix)** and repeat across the whole slider range: does the completion tick move?
* Press **Reset** and compare the timelines side by side with inheritance off and on.
* Explain aloud why the medium-priority task has nothing to do with the mutex yet still causes the delay.

The Fix: Priority Inheritance
------------------------------------

The moment a high-priority task blocks on a mutex, the task currently
holding that mutex temporarily **inherits** the blocked task's
priority. For as long as it holds the mutex, nothing below that
borrowed priority level can preempt it -- which means it gets to
finish its critical section and release the mutex as quickly as its
own work actually requires, immune to however much lower- and
medium-priority work happens to be queued up elsewhere.

This doesn't eliminate waiting. The high-priority task still has to
wait for the mutex holder's critical section to finish -- that part
was always going to happen. What priority inheritance eliminates is
the *unbounded* extra wait caused by unrelated medium-priority work
getting in the way.

Related Terms From the Same Topic
-----------------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 75

   * - Term
     - What it means
   * - Interrupt / ISR
     - A signal that pauses normal execution to run a short handler
       function immediately, then resumes exactly where it left off
   * - Polling vs. interrupt-driven
     - Repeatedly asking "is it ready yet?" in a loop (wastes CPU)
       versus being tapped on the shoulder only when something is
       actually ready
   * - Race condition
     - Two tasks read-modify-write the same shared data at once, and
       the result depends on unpredictable timing -- what a mutex
       exists to prevent
   * - Jitter
     - Variation in how consistently a task runs on schedule -- a
       task due every 10ms that actually fires anywhere from 8-13ms
       has high jitter
   * - Hard vs. soft real-time
     - Hard real-time: missing a deadline is a failure (airbags,
       pacemakers). Soft real-time: missing a deadline just degrades
       quality (video streaming, games)

Remember
------------

#. Priority inversion is a high-priority task waiting on a lock held by a low-priority one, while a medium-priority task keeps running.
#. The wait can grow without limit if the medium workload grows.
#. Priority inheritance fixes it by letting the lock holder borrow the blocked task's priority.

See Also
--------------

See :doc:`watchdog_timer_interactive` for the other classic embedded
fault-tolerance mechanism -- where this page catches one specific
scheduling bug (a low-priority task blocking a high-priority one), a
watchdog catches the general case of "something hung and nobody
noticed," regardless of why.
