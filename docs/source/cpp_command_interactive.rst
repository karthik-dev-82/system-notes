Command Pattern: Undo/Redo
==========================

A command is just an action packaged up with its own inverse. Undo
doesn't rewind anything -- it runs that stored inverse. Redo re-runs
the original. Add, move, recolor, or delete shapes below, then unwind
and replay the exact history.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Command**
     - An action packaged together with its own inverse
     - A form with a "cancel this" slip stapled on
   * - **Undo**
     - Running the stored inverse of the last command
     - Using the cancel slip
   * - **Redo**
     - Re-running the original command
     - Filing the form again
   * - **History stack**
     - The list of commands with a pointer to the current position
     - A pile of forms with a bookmark
   * - **Closure (lambda capture)**
     - A function that remembers values captured when it was created
     - A note that remembers what the page said at the time


.. raw:: html
   :file: _static/cpp_command_widget.html

Every action above -- add, move, recolor, delete -- is exactly this
shape in real C++: a command that captures its own inverse as a
closure at creation time, pushed onto a history stack that a new
action truncates past the current point.

.. code-block:: cpp

   struct Command {
       std::function<void()> doIt;
       std::function<void()> undoIt;
   };

   Command makeMoveCommand(Shape& shape, Point from, Point to) {
       return Command{
           /*doIt=*/   [&shape, to]   { shape.pos = to; },
           /*undoIt=*/ [&shape, from] { shape.pos = from; }   // captured now, not looked up later
       };
   }

   std::vector<Command> history;
   size_t pointer = 0;

   void execute(Command cmd) {
       cmd.doIt();
       history.resize(pointer);         // a new action discards any redo-able tail
       history.push_back(std::move(cmd));
       pointer++;
   }
   void undo() { if (pointer > 0) history[--pointer].undoIt(); }
   void redo() { if (pointer < history.size()) history[pointer++].doIt(); }

Things to Try
--------------

* Add a circle and a square, move them with the arrow buttons, then press **Undo** step by step back to empty.
* Press **Redo** to replay the same history exactly.
* Undo twice, then make a **new** action: what happens to the redo history, and why?
* Recolor or delete a shape and undo it: the inverse was captured when the command was made, not looked up later.

See :doc:`cpp_singleton_interactive`, :doc:`cpp_observer_interactive`,
:doc:`cpp_strategy_interactive`, and :doc:`cpp_decorator_interactive` for
the other modern-C++ pattern widgets in this series.

Remember
------------

#. A command packages an action together with how to undo it.
#. Undo and redo are a history stack plus a pointer to the current position.
#. A new action after an undo discards the redo history.

