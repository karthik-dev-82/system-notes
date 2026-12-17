Standard Deviation
==================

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
