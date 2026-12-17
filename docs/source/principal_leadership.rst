Principal Engineer: Leadership and Decisions
============================================

.. contents:: On this page
   :local:
   :depth: 1

The Big Idea
-------------

Think of a ship's navigator. The navigator rarely steers, yet every
turn the crew makes follows the chart they drew and the reasons they
wrote in the log. A principal engineer works much the same way: less
time at the wheel, more time making sure the whole team picks good
headings, can see why, and can change course cheaply.

.. list-table:: Terms used on this page
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **ADR**
     - Architecture decision record: a short note recording one decision, the options, and the reasoning
     - A ship's log entry for one course change
   * - **RFC / design document**
     - Request for comments: a written proposal shared for review before building. Companies use the names differently
     - A draft plan pinned up for neighbours to comment on before building
   * - **Technical debt**
     - Shortcuts whose cost keeps being paid later
     - A loan: interest every month until you repay
   * - **Blameless postmortem**
     - A written review of an incident that looks for system causes, not culprits
     - A flight-safety investigation: find what let it happen
   * - **STAR**
     - Situation, Task, Action, Result: a common layout for behavioural interview answers
     - A four-part story outline
   * - **Principal engineer**
     - The exact meaning and level differ between companies. This page describes common patterns, not a standard
     - The navigator who charts the course, not the one at the wheel

The Habits in Seven Lines
--------------------------

1. **Write decisions down** so the reasoning outlives the meeting.
2. **Make trade-offs explicit**: say what you give up, not only what you gain.
3. **Weigh build against buy** with stated priorities, then test how fragile the answer is.
4. **Argue for debt work as interest**: days lost per month versus days to fix.
5. **Turn conflict into criteria**: agree what good looks like before debating options.
6. **Review incidents without blame** and finish with owned, dated actions.
7. **Keep your own stories ready**: specific, measured, and honest about trade-offs.

Play With It
-------------

Seven tabs. Tab 1 is a decision-record builder with simple quality
checks. Tab 2 scores build, buy and self-host options with weights you
control, then shows how fragile the winner is. Tab 3 treats tech debt
as interest and charts the cost of doing nothing. Tabs 4 and 5 are
scenario drills for hard situations and blameless reviews. Tab 6 checks
a story you write against the STAR layout. Tab 7 is an interview
flashcard drill. All numbers and scores are invented for practice.

.. raw:: html

   <iframe id="plViz" src="_static/principal_leadership_visualizer.html"
           title="Principal engineer leadership and decisions"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('plViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'plViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/principal_leadership_visualizer.html>`__.

Things to Try
--------------

* Tab 1: load the weak example, note which checks fail, then fix it.
* Tab 2: switch to "Robot telemetry pipeline", then set "Core to what makes us different" to 0. Does the winner change?
* Tab 3: spend the whole budget on the biggest item, then press "best use". Compare the 12-month result.
* Tab 4: answer before reading the options' feedback; note which reasoning you would reuse.
* Tab 6: write one real story and say it aloud in under two minutes.

A Decision Record, Piece by Piece
----------------------------------

.. list-table::
   :header-rows: 1
   :class: longtable
   :widths: 22 78

   * - Part
     - What it answers
   * - Context
     - What is true today: numbers, constraints, deadlines
   * - Options
     - What else was seriously considered
   * - Decision
     - What was chosen and the main reason
   * - Consequences
     - What gets easier and what gets harder, good and bad
   * - Revisit when
     - The trigger that should reopen the decision

Common Patterns for Hard Situations
------------------------------------

.. list-table::
   :header-rows: 1
   :class: longtable
   :widths: 30 70

   * - Situation
     - A pattern that often works
   * - Two teams disagree
     - Agree criteria and success measures first, then compare options
   * - Sharp criticism of your design
     - Ask for the scenario, test the design against it, record the result
   * - Tight deadline, risky shortcut
     - Quantify the risk, offer options, let the owner decide in writing
   * - Incident in progress
     - Mitigate first; keep updates about facts, not people
   * - Request for a rewrite
     - Tie it to an outcome; prefer replacing piece by piece with milestones
   * - Colleague who needs growth
     - Ask for their hypothesis, coach the method, pair on hard parts

Your Own Stories
-----------------

The most valuable part of this page is the part only you can write.
Keep a short list here, in your own notes, of real examples for each
theme: a decision you drove, a disagreement you resolved, an incident
you led, someone you grew, a risk you surfaced. For each, note the
numbers and what you would do differently.

What the Animation Simplifies
------------------------------

* The scores in Tab 2 are invented, and weighted sums hide judgement. The point is the method.
* Tech debt rarely has clean monthly costs; teams estimate them roughly.
* The quality checks in Tabs 1 and 6 look for words and numbers. They cannot judge whether the thinking is good.
* Scenario answers depend on company culture and context. There is seldom one right answer.

Remember
---------

* A decision nobody can find or understand will be remade, usually worse.
* Say what you are giving up. A trade-off without a cost is a sales pitch.
* Debt is a loan: show the interest and the payback time.
* Agree criteria before debating options.
* Blameless means looking for fixable causes, not avoiding accountability.
* Specific, measured stories beat general claims.

See Also
---------

* :doc:`system_design`
* :doc:`url_shortener_interactive`
* :doc:`resilience_patterns_interactive`

Also related:

* :doc:`architectural_patterns`: the technical side of decisions
