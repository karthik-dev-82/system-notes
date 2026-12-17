Python itertools
================

``itertools`` is the standard library's toolkit of pre-built lazy
iterator combinators -- the same suspend/produce-on-demand idea from
:doc:`python_generators_interactive`, packaged as ready-made functions
instead of hand-written ``yield`` statements. This page picks three
with genuinely surprising, easy-to-get-wrong behavior, verified against
real CPython output before anything below was built -- not recalled
from memory.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Iterator**
     - An object you pull values from one at a time with next()
     - A ticket dispenser: one ticket per pull
   * - **Lazy**
     - Produces each value only when asked, never all up front
     - Cooking each dish when ordered, not a buffet in advance
   * - **groupby**
     - Merges only consecutive equal items, so sort first
     - Sorting laundry only by what is next to each other on the pile
   * - **tee**
     - Splits one iterator into several that share one buffer
     - Photocopying pages as readers fall behind the first
   * - **count / cycle**
     - Infinite iterators: count up forever, or loop a sequence forever
     - A counter that never stops; a carousel
   * - **enumerate**
     - Pairs each item with its index, lazily
     - Numbering the seats as people walk in

``itertools.groupby``: Only Groups What's Already Adjacent
------------------------------------------------------------------------

The single most common ``groupby`` bug: it does **not** collect every
element with a matching key from anywhere in the sequence. It only
merges a run of *consecutive* equal elements -- the moment the key
changes, even briefly, the next matching element starts an entirely
new group.

.. code-block:: python

   import itertools

   data = ['a', 'a', 'b', 'a', 'a', 'b', 'b']

   [(k, list(g)) for k, g in itertools.groupby(data)]
   # [('a', ['a', 'a']), ('b', ['b']), ('a', ['a', 'a']), ('b', ['b', 'b'])]
   # FOUR groups -- the two 'a' runs never merge

   [(k, list(g)) for k, g in itertools.groupby(sorted(data))]
   # [('a', ['a', 'a', 'a', 'a']), ('b', ['b', 'b', 'b'])]
   # sort first, and now it's exactly one group per key

If you want "every element with this key, wherever it appears," sort
by that key first (or reach for ``collections.defaultdict``/``Counter``
instead) -- ``groupby`` alone is a streaming, single-pass tool, not a
full grouping operation.

``itertools.tee``: Splits One Iterator, Shares One Buffer
------------------------------------------------------------------------

``tee`` gives you *n* independent iterators over the same source
without re-running it *n* times. The catch: only one of them can
actually be "ahead" for free. If one consumer races far past the
other, ``tee`` has to buffer every element the slower one hasn't seen
yet -- confirmed directly against CPython's actual implementation
(``Modules/itertoolsmodule.c``): the buffer is a reference-counted
linked list, and a cached block is only freed once *every* child has
advanced past it. It genuinely grows while one reader leads and
shrinks back down the moment the other catches up -- not a fixed-size
cache, not unbounded forever.

.. code-block:: python

   a, b = itertools.tee(source, 2)
   next(a); next(a); next(a)   # a is now 3 ahead of b
   # those 3 values are held in a shared buffer -- the source itself
   # was only read 3 times, not 6, and b will get them from the buffer,
   # not a fresh read, once it catches up

Play With It
------------------

All three tabs below run the real algorithms live -- including
``groupby``'s consecutive-only grouping and ``tee``'s buffer actually
growing and shrinking as you pull from each reader independently.

.. raw:: html
   :file: _static/py_itertools_widget.html

``itertools.count`` / ``itertools.cycle``: Genuinely Infinite
------------------------------------------------------------------------

Both produce values forever -- there is no length, no natural end.
Always pair them with something that bounds them, like ``islice`` or
``zip`` against a finite iterable:

.. code-block:: python

   itertools.count(10, 5)          # 10, 15, 20, 25, ... forever
   itertools.islice(itertools.count(10, 5), 5)   # stop it at 5 values

   itertools.cycle(['x', 'y', 'z'])   # x, y, z, x, y, z, x, ... forever

``cycle`` has its own quiet cost: since it can't re-read its source a
second time, it has to remember every element from the first pass
through, so it only makes sense on something you're already willing
to hold in memory once.

A Short Aside: ``enumerate`` Is the Same Idea
------------------------------------------------------------------

``enumerate`` isn't part of ``itertools`` -- it's a builtin -- but it's
built from exactly the same idea as ``count``, and the equivalence is
exact, not approximate:

.. code-block:: python

   list(enumerate(['p', 'q', 'r'], start=5))
   # [(5, 'p'), (6, 'q'), (7, 'r')]

   list(zip(itertools.count(5), ['p', 'q', 'r']))
   # [(5, 'p'), (6, 'q'), (7, 'r')]
   # identical, element for element

``enumerate`` is really just "pair each item with a running counter" --
the same pattern ``count`` exists to provide generically, specialized
into one convenient builtin because it's so common.

Remember
------------

#. ``groupby`` merges only *consecutive* equal keys -- sort first if
   you want every occurrence of a key grouped together.
#. ``tee`` shares one buffer across its children; the memory cost is
   the *gap* between the furthest-ahead and furthest-behind reader, not
   the total data ever produced.
#. ``count`` and ``cycle`` never stop on their own -- always bound them
   with ``islice`` or a finite partner in ``zip``.
#. ``enumerate(items, start)`` is exactly ``zip(count(start), items)``,
   just spelled as one builtin for the common case.

See Also
--------------

:doc:`python_generators_interactive` for the ``yield``-based mechanism
every one of these tools is ultimately built on top of.
:doc:`python_hashing_interactive` for ``collections.Counter`` and
``defaultdict``, the tools to reach for when you actually want *every*
occurrence of a key grouped, not just consecutive runs.
