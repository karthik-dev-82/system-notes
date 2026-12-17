Singleton: Thread-Safe Static Init
==================================

C++11's function-local static variables are guaranteed thread-safe to
initialize -- exactly once, no matter how many threads race to call
``getInstance()`` at the same moment. This is the mechanism itself,
side by side with the naive unsynchronized pattern it replaced.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Singleton**
     - A class with exactly one instance, reached through a single function
     - The one town hall
   * - **Function-local static**
     - A variable inside a function constructed once, thread-safely since C++11
     - A light switched on once, for everyone
   * - **Race**
     - Two threads reaching the check at the same time and both acting
     - Two people grabbing the last seat
   * - **Thread-safe initialization**
     - Construction happens on one thread while others wait
     - The first person opens the shop and others wait outside


.. raw:: html
   :file: _static/cpp_singleton_widget.html

Safe mode above is exactly this: a function-local ``static`` is
guaranteed by the standard to construct on only one thread, with every
other thread that arrives during construction blocking until it's
done rather than racing past it. Unsafe mode is the naive pattern that
guarantee replaced.

.. code-block:: cpp

   class Widget {
   public:
       static Widget& getInstance() {
           static Widget instance;   // constructed exactly once -- C++11 guarantees this is thread-safe
           return instance;
       }
       Widget(const Widget&) = delete;
       Widget& operator=(const Widget&) = delete;
   private:
       Widget() = default;
   };

   // The pre-C++11 pattern Unsafe mode reproduces -- not thread-safe:
   Widget* instance = nullptr;
   Widget* getInstanceUnsafe() {
       if (!instance) instance = new Widget();   // two threads can both see nullptr here...
       return instance;                          // ...and both construct; one gets silently orphaned
   }

See :doc:`cpp_command_interactive`, :doc:`cpp_observer_interactive`,
:doc:`cpp_strategy_interactive`, and :doc:`cpp_decorator_interactive` for
the other modern-C++ pattern widgets in this series.

Things to Try
--------------

* Press **Randomize arrival ticks** with **Safe** mode: how many times is the instance constructed?
* Switch to **Unsafe** mode and randomize again until two threads both construct it.
* Say why the unsafe version can construct twice, then check against the code below the widget.

Remember
------------

#. A singleton has exactly one instance, reached through one function.
#. A function-local static is constructed once, and since C++11 that construction is thread-safe.
#. Hand-written check-then-create code can race when two threads arrive together.

