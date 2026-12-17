Amortization: One Word, Two Worlds
======================================

Amortization is one word that means two different things in two worlds,
and both mean the same idea: **a big cost, chopped into small slices
you hardly notice.** In finance it is how a mortgage works. In C++ it is
why ``std::vector::push_back`` is cheap on average even though a single
call can be slow.

.. list-table:: Terms used here
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Principal**
     - The part of a loan payment that shrinks the debt
     - The part of your payment that actually reduces what you owe
   * - **Interest**
     - The part of a loan payment that pays the lender
     - The rent you pay for borrowing the money
   * - **Amortized O(1)**
     - Constant cost per operation *on average*, even if one operation is expensive
     - One slow day in a month of fast ones: the average day is still quick
   * - **Capacity (cap)**
     - How many slots a vector has reserved
     - The number of seats booked in a restaurant
   * - **Size**
     - How many slots a vector actually holds
     - The number of people sitting down
   * - **Reallocation**
     - Getting a bigger block of memory and copying everything over
     - Moving to a bigger table and carrying every plate across

.. note::

   All numbers in the animation are invented.

Play With It
------------------

Three tabs. Tab 1 is the money version. Tab 2 is the vector, where you
can watch items physically copy into a bigger block. Tab 3 shows when
the average is not good enough.

.. raw:: html

   <iframe id="amortViz" src="_static/amortization_visualizer.html"
           title="Amortization: One Word, Two Worlds visualizer"
           style="width:100%; height:1000px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('amortViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'amortViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/amortization_visualizer.html>`__.


World 1: A Mortgage
------------------------

You buy a house for 300,000. You do not pay it today. The bank lends it
and you pay the same amount every month for 30 years. Each payment does
two jobs at once: a slice repays the loan (principal) and a slice pays
the bank for lending (interest).

**Early on most of the payment is interest. Later most is principal.**
Yet every month you pay the same amount. The cost is spread out, and
that is amortization.

**One sentence:** amortization is spreading a big cost across many
small, equal payments over time.

Things to try in tab 1:

#. Press **Play through the years** and watch the orange (interest) bars
   shrink as the blue (principal) bars grow, while the bar *height*,
   the total paid that year, stays the same.
#. Drag the interest rate up. The monthly payment rises and the early
   years become even more interest-heavy.
#. Shorten the loan to 15 years. The payment is larger but the total
   interest over the loan drops a lot.

World 2: ``std::vector::push_back``
----------------------------------------

A vector holds three things: a pointer to a block of heap memory, a
``size`` (items stored) and a ``cap`` (slots reserved). While
``size < cap``, ``push_back`` just writes into the next slot. Cheap.

When ``size == cap`` there is no room. The vector does this:

.. uml::

   !theme plain
   start
   :push_back called;
   if (size equals cap) then (no)
     :Write item in next slot; <<#LightGreen>>
   else (yes)
     :malloc a block of double the capacity; <<#LightSalmon>>
     :Copy every old item across; <<#LightSalmon>>
     :free the old block; <<#LightSalmon>>
     :Write item in next slot; <<#LightGreen>>
   endif
   stop

The orange steps are the expensive ones. Most calls take the green path
only.

Things to try in tab 2:

#. Press **Auto-push to 17** and watch the pushes that copy: 1, 2, 3, 5,
   9 and 17. Everything in between is a single cheap write.
#. Watch the **running average** line. It wobbles, then flattens near 2
   to 3 instead of climbing.
#. Notice how far apart the spikes get. The capacity doubles each time,
   so the next copy needs twice as many cheap pushes first.

The Maths, Small Version
------------------------------

Do N = 16 pushes. The copies are 1 + 2 + 4 + 8 = 15. Total work is
about N pushes + N copies = 2N. Divide by N pushes and the average is
about 2.

**That is amortized O(1):** no matter how many items you add, the
average cost per push stays constant. The rare expensive push is
"paid for" by all the cheap ones before it, like a house paid for by
many small payments.

Two Worlds, One Idea
--------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 24 38 38

   * - Question
     - Finance
     - ``std::vector``
   * - The big cost
     - Buying the house
     - Reallocation, copying N items
   * - Spread over
     - 30 years of payments
     - The next N ``push_back`` calls
   * - What it feels like
     - Each month is cheap
     - Each normal push is O(1)
   * - One lump charge
     - The bank advances 300,000
     - One reallocation costs O(N)
   * - Result
     - Predictable cash flow
     - O(1) average insert
   * - The catch
     - You pay interest
     - A rare O(N) worst case

When Amortized O(1) Is Not Enough
----------------------------------------

The guarantee is about the **average**. Any single call can still be
O(N). If you care about worst-case latency, such as real-time systems or
robotics, one long pause can matter more than a good average. The fix
is to reserve the space up front:

.. code-block:: cpp

   result.reserve(10000);          // one malloc, zero reallocations
   for (auto& row : rows) {
       result.push_back(row);      // always O(1), no surprises
   }

In tab 3, run both versions. The averages look alike, but plain
``push_back`` has one push that copies hundreds or thousands of items,
while the reserved version never stalls.

What the Animation Simplifies
----------------------------------

* The mortgage chart does the real calculation for a fixed-rate loan,
  with made-up inputs. It ignores fees, taxes and changing rates.
* The vector demo always doubles. That is the textbook strategy. Real
  standard libraries may grow by another factor (some use 1.5x), and the
  amortized argument still holds. This is general knowledge, not
  something drawn from your original notes.
* Copying here moves single items. Real copies move or copy objects of
  any size, which changes the real cost but not the shape of the argument.

Remember
------------

#. Amortization is a big cost chopped into tiny, nearly invisible
   slices.
#. Vector doubling makes the *average* push constant, but a single push
   can still be slow.
#. Need predictable latency? Call ``reserve(N)`` first.

See Also
--------------

:doc:`cpp_memory_interactive` for how heap memory behaves, which is
where the vector's block lives. :doc:`standard_deviation_interactive`
for another case where the average hides what individual cases do.
