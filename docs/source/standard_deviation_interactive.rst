Standard Deviation: Play With It
====================================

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

**Standard deviation (SD)** tells you how spread out your data is. It is
a consistency meter. Think of darts: if everyone's darts land close
together, the SD is small. If they are scattered across the board, the
SD is large. Two players can have the *same average* position and very
different aim.

.. list-table:: Terms used here
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Mean (or average)**
     - The sum divided by the count
     - The fair share if everything were split evenly
   * - **Standard deviation**
     - The typical distance of a value from the mean
     - How scattered the darts are around the bullseye
   * - **Normal distribution**
     - The bell-shaped pattern many natural measurements follow
     - Most people near average height, a few very short or tall
   * - **Variance**
     - The SD squared; it shows up as the "average square" in tab 3
     - The same scatter measured in squared units

.. note::

   The numbers in the animation (dart spreads, cookie sizes, test scores) are
   invented for teaching.

Play With It
------------------

Four tabs. Tab 1 throws darts for a steady and a wild player. Tab 2
bakes three cookie batches with the same average. Tab 3 runs the
calculation one step at a time and draws it. Tab 4 drops 500 students
onto a bell curve.

.. raw:: html

   <iframe id="sdViz" src="_static/standard_deviation_visualizer.html"
           title="Standard Deviation: Play With It visualizer"
           style="width:100%; height:1000px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/standard_deviation_visualizer.html>`__.


The Big Idea: Same Average, Different Consistency
------------------------------------------------------

Three cookie batches, all averaging 5 cm:

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 20 40 40

   * - Batch
     - Sizes
     - Standard deviation
   * - A
     - 5, 5, 5, 5, 5
     - 0, no spread at all
   * - B
     - 4, 5, 5, 5, 6
     - Small, a little spread
   * - C
     - 2, 4, 5, 6, 8
     - Large, big spread

Same average, very different consistency. That is why the average alone
is not enough. Pizza makes it vivid: two shops both claim "30 minutes
on average". One delivers between 25 and 35 minutes. The other between 10
and 50. You would trust the first one, and the SD is the number that says
why.

Things to try in tab 1 (darts):

#. Press **Throw 10 each**. Both players aim at the centre, so the red
   **+** (the average landing spot) stays near the middle for both.
#. Compare the "measured spread". The steady player's number is small
   and the wild player's is large. That number is the SD.
#. Drag the wild player's slider down toward the steady one's. The two
   boards start to look alike.

Things to try in tab 2 (cookies):

#. Click Batch A, B and C. The average never changes. The blue band
   (one SD either side of the average) widens.
#. Drag **Stretch the spread** to 0. Every cookie collapses onto the
   average and the SD hits zero.

The Recipe
---------------

.. uml::

   !theme plain
   start
   :Step 1 find the average; <<#LightBlue>>
   :Step 2 find each distance from the average; <<#LightGreen>>
   :Step 3 square those distances; <<#GreenYellow>>
   :Step 4 average the squares; <<#LightSalmon>>
   :Step 5 take the square root; <<#LightBlue>>
   stop

Worked example with scores 70, 80, 90:

#. Average = (70 + 80 + 90) / 3 = 80.
#. Distances: 70 is 10 away, 80 is 0 away, 90 is 10 away.
#. Square them: 100, 0, 100. (Squaring makes every distance positive.)
#. Average the squares: (100 + 0 + 100) / 3 = 66.67.
#. Square root: sqrt(66.67) = 8.16.

**Standard deviation = 8.16.** Scores typically sit about 8 points from
the average.

Things to try in tab 3:

#. Press **Next step** and watch step 3 draw each squared distance as a
   real square. A distance of 10 becomes a square of area 100.
#. In step 4 the squares merge into one **average square** of area
   66.67.
#. In step 5 the **side** of that square is the SD. The odd-looking
   square root just turns an *area* back into a *length*, so the SD is
   in the same units as your data (points, cm, minutes).
#. Switch the scores to 78, 80, 82 and replay it. The squares shrink.

The 68-95-99.7 Rule
-------------------------

For data shaped like a bell curve:

* About **68%** of values fall within 1 SD of the mean.
* About **95%** fall within 2 SDs.
* About **99.7%** fall within 3 SDs.

Picture rings around a bullseye. If test scores average 80 with SD 10,
68% of students score 70 to 90, 95% score 60 to 100, and 99.7% score 50
to 110.

Things to try in tab 4:

#. Press **Drop 500 students**. They pile into bins and form a bell.
   The live percentages land near 68, 95 and 99.7 (a little noisy,
   because 500 is a small crowd).
#. Change the spread from 10 to 5, then to 15, and drop again. The ring
   *boundaries* move, but the percentages stay the same. The rule is
   about SD units, not about points.

Why Engineers Care
------------------------

Quality control. Bolts that should be 10 mm need the right average
**and** a tiny SD. Average 10 mm with SD 2 mm means some bolts are 8 mm
and some 12 mm, and they will not fit.

Population versus sample
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The recipe above divides by N, which is the *population* SD. When your
data is only a *sample* of something bigger, statisticians usually divide
by N - 1 instead, giving a slightly larger number. For 70, 80, 90 that
would be 10 rather than 8.16. This is general statistics knowledge, not
part of the original notes; check which one your tool or spreadsheet
uses.

What the Animation Simplifies
----------------------------------

* Dart "measured spread" is the typical distance from the average spot,
  in screen pixels. It is the same idea as SD, applied in two dimensions.
* Throws are random, so a few darts can mislead. Press **Throw 10 each**
  a few more times and the measured values settle.
* The 68-95-99.7 numbers hold for bell-shaped data. Skewed or lumpy data
  follows different percentages.
* The bell curve overlay is scaled by eye to the histogram, not fitted.

Remember
------------

#. Standard deviation is a consistency meter: small is predictable,
   large is variable.
#. The same average does not mean the same consistency.
#. Recipe: mean, distances, square, average, square root. The last step
   turns an area back into a length.
#. Rings: 68, 95 and 99.7 percent within 1, 2 and 3 SDs, for bell-shaped
   data.

See Also
--------------

:doc:`amortization_interactive` for another idea where averages hide
what individual cases do.
