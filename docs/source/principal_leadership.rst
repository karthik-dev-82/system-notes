Principal Engineer: Leadership and Decisions
============================================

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

     div.document div.admonition {
       background: #f7f6f2;
       border: 1px solid #cdd6cc;
       border-left: 4px solid #a67c1f;
       border-radius: 4px;
       padding: 14px 18px;
       margin: 4px 0 22px;
     }
     div.document div.admonition p.admonition-title {
       font-weight: 700;
       color: #a67c1f;
       margin: 0 0 8px;
       font-size: 0.72rem;
       letter-spacing: 0.06em;
       text-transform: uppercase;
     }
     div.document div.admonition p:last-child { margin-bottom: 0; }
     div.document div.admonition.warning,
     div.document div.admonition.attention,
     div.document div.admonition.caution { border-left-color: #b0432a; }
     div.document div.admonition.warning p.admonition-title,
     div.document div.admonition.attention p.admonition-title,
     div.document div.admonition.caution p.admonition-title { color: #b0432a; }
     div.document div.admonition.tip,
     div.document div.admonition.hint,
     div.document div.admonition.important { border-left-color: #3d5c3d; }
     div.document div.admonition.tip p.admonition-title,
     div.document div.admonition.hint p.admonition-title,
     div.document div.admonition.important p.admonition-title { color: #3d5c3d; }
   </style>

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
