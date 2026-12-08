Observer Pattern: Play With It
=====================================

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

A subject keeps a list of observers and calls each one back whenever
something happens. The pattern itself is simple enough to state in a
sentence -- the part that actually bites people in real C++ is
lifetime: what does the subject do when an observer is destroyed
without ever telling it?

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Subject**
     - The object that keeps a list of observers and notifies them
     - A newsletter publisher
   * - **Observer**
     - An object called back when the subject changes
     - A subscriber
   * - **Raw pointer**
     - An address with no information about the object's lifetime
     - A street address with no guarantee the house exists
   * - **weak_ptr**
     - A non-owning pointer that can tell whether the object is still alive
     - A tracked address that tells you if the house is gone
   * - **Use-after-free**
     - Calling an object that has already been destroyed
     - Mailing a subscriber who has moved away


.. raw:: html
   :file: _static/cpp_observer_widget.html

Things to Try
--------------

* Choose **Unsafe (raw pointer)**, add observers, destroy one without unsubscribing, then press **Notify (price update)**.
* Choose **Safe (weak_ptr)** and repeat: what happens to the destroyed observer?
* Check which observers still received an update before the failure in unsafe mode.

Two Ways to Store the Observer List
---------------------------------------------

Unsafe mode above stores each observer as a raw pointer -- exactly
this:

.. code-block:: cpp

   struct Subject {
       std::vector<Observer*> observers;
       void notify(int price) {
           for (auto* o : observers) o->update(price);   // no liveness check
       }
   };

Destroy an observer without unsubscribing it first, and that pointer
is still sitting in ``observers`` pointing at freed memory. The next
``notify()`` walks straight into it. This isn't a hypothetical: the
exact shape of this code, compiled with ``-fsanitize=address`` and run
against that exact sequence, reports a genuine
``AddressSanitizer: heap-use-after-free`` the instant the loop reaches
the destroyed observer -- not a simulated error state, a real one.
Observers earlier in the list still get their update first; observers
later in the list never run at all, because the process is gone by
the time the loop would reach them.

Safe mode replaces the raw pointer with a ``std::weak_ptr``:

.. code-block:: cpp

   struct Subject {
       std::vector<std::weak_ptr<Observer>> observers;
       void notify(int price) {
           for (auto it = observers.begin(); it != observers.end(); ) {
               if (auto sp = it->lock()) { sp->update(price); ++it; }
               else it = observers.erase(it);   // expired -- dropped safely, nothing dereferenced
           }
       }
   };

A ``weak_ptr`` doesn't keep its target alive, and it doesn't go
dangling when the target dies either -- ``lock()`` returns a live
``shared_ptr`` if the object still exists, or an empty one if it
doesn't, with no way to touch freed memory either way. This is the
standard, idiomatic C++ answer to "the subject and its observers don't
agree on who's responsible for lifetime," not a trick specific to this
widget.

The Discipline That Works Without weak_ptr
---------------------------------------------------

Unsubscribing before destroying an observer avoids the bug in *either*
mode -- try it in the widget. The problem was never "raw pointers are
wrong," it's that nothing enforces remembering to unsubscribe, and the
consequence of forgetting is silent until something happens to walk
over that exact pointer. ``weak_ptr`` doesn't make the discipline
unnecessary so much as make it unnecessary to enforce by hand.

See :doc:`cpp_smart_pointers_interactive` for ``weak_ptr`` on its own,
without an Observer's subject/notify machinery around it -- just the
strong-count/weak-count/``lock()`` mechanism by itself, next to
``unique_ptr`` and ``shared_ptr`` for comparison.

See :doc:`cpp_command_interactive`, :doc:`cpp_singleton_interactive`,
:doc:`cpp_strategy_interactive`, and :doc:`cpp_decorator_interactive` for
the other modern-C++ pattern widgets in this series.
