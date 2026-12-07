Threads & Synchronization: Play With It
==============================================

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

:doc:`threads_processes_synchronization` covers what a mutex, a
semaphore, a condition variable, and a deadlock *are*. This page is
about actually *driving* them -- for the two trickiest ideas (race
conditions and deadlock), you control the exact order the threads
take their steps yourself, including trying to construct the bug on
purpose.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Race condition**
     - A bug where the result depends on the order two threads happen to run
     - Two people editing the same cheque at once
   * - **Mutex**
     - A lock only one thread can hold at a time
     - A single-key bathroom
   * - **Semaphore**
     - A counter that allows up to N threads in at once
     - A car park with N spaces
   * - **Condition variable**
     - A way for a thread to sleep until another thread signals it
     - A bell that wakes the waiter
   * - **Busy-polling**
     - Repeatedly checking for work instead of sleeping
     - Asking "are we there yet" every second
   * - **Deadlock**
     - Threads each holding a lock the other needs, so none can proceed
     - Two cars nose to nose in a narrow lane

Play With It
------------------

Four scenarios, deliberately in the order they motivate each other:

1. **Race Condition** -- two threads incrementing a shared counter, with
   full manual control over which thread takes its next micro-step.
   Step them yourself and try to cause the bug, or press the demo
   button for a guaranteed one. Flip to "With Mutex" and notice you
   *can't* cause it no matter how you order the steps.
2. **Semaphore Slots** -- a counting semaphore with an adjustable
   number of slots. Turn it down to ``N=1`` and watch it become,
   exactly, a mutex.
3. **Condition Variable** -- the same producer at the same pace, with
   the consumer either busy-polling or genuinely asleep until
   notified. Watch the "checks performed" counter for the entire
   point of the exercise.
4. **Deadlock** -- two threads, two locks. In one mode you can
   construct a real deadlock; in the other, provably, you cannot.

.. raw:: html
   :file: _static/threads_sync_widget.html

Why Manual Stepping, Not Just an Animation
--------------------------------------------------

The race-condition and deadlock scenarios above let you click "Step
Thread A" / "Step Thread B" instead of just watching a fixed
animation, on purpose. The whole reason these bugs are dangerous in
real systems is that they depend on an interleaving you don't control
and usually can't reproduce on demand. Watching a canned animation of
"the bug happening" tells you it's possible; choosing the interleaving
yourself -- and noticing that plenty of *other* orders you could pick
give the right answer -- makes the actual danger click: it isn't that
unsynchronized code is always wrong, it's that it's only *sometimes*
wrong, on a schedule you don't get to see or test for. That's exactly
why these bugs pass code review and testing and then show up in
production under load.

The Common Thread
------------------------

All four scenarios are really one idea wearing different clothes:
**multiple threads touching shared state, and something has to
decide who goes when.**

* A mutex decides "exactly one, ever."
* A semaphore decides "up to N, at once" -- a mutex is just the
  ``N=1`` case, not a different mechanism.
* A condition variable adds "and let the ones who have nothing to do
  actually sleep instead of spinning."
* A deadlock is what happens when the "who goes when" rule itself
  contains a contradiction -- two threads each waiting on something
  only the other one can give up.

See :doc:`threads_processes_synchronization` for the C++ code
(``std::mutex``, ``std::counting_semaphore``,
``std::condition_variable``) behind each of these, and for how they
map onto the kitchen/restaurant analogies used throughout that page.
See :doc:`cpp_scoped_lock_interactive` for the deadlock tab's other
real fix -- ``std::scoped_lock``, which avoids deadlock algorithmically
instead of by enforcing a consistent lock order.
