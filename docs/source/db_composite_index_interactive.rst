Composite Indexes & the Leftmost Prefix Rule
============================================

.. note::

   Fourth in the small series built on the same 20-country dataset
   from :doc:`databases_postgresql_mongodb_redis` (full table:
   :doc:`db_country_dataset`). See :doc:`db_index_scan_interactive`
   for the single-column version of this same idea.

A composite index on ``(region, currency)`` can serve a query on
``region`` alone, or on ``region`` and ``currency`` together -- but
never on ``currency`` alone. That's the leftmost prefix rule, and it's
not a rule of thumb, it's a direct consequence of how a B-Tree index is
physically sorted.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Composite index**
     - One index over several columns in a fixed order, such as (region, currency)
     - A phone book sorted by surname, then first name
   * - **Leftmost prefix rule**
     - An index helps only for a query using its leading columns, in order
     - You can find a surname, not just a first name
   * - **B-Tree**
     - The sorted tree structure indexes are usually built from
     - A sorted filing cabinet
   * - **Covering (index-only)**
     - A query answered from the index alone, without fetching rows
     - Answering from the book's index without opening the page

Play With It
------------------

Build a composite index, build a query against the same country data,
and see exactly which columns the index actually gets to use for
narrowing the search, which ones fall back to row-by-row rechecking,
and whether the query can be answered from the index alone.

.. raw:: html
   :file: _static/db_composite_index_widget.html

Things to Try
--------------

* Build an index on (region, currency) and query region alone: does the index narrow the search?
* Query currency alone against the same index: which columns can it use, and why not?
* Query both columns and check whether the answer comes from the index alone.
* Change the column order of the index and repeat; which queries are now served and which are not?

Remember
------------

#. A composite index is sorted by its columns in order, so it helps only queries that use a leading prefix of them.
#. A query that skips the first column cannot use the index well.
#. If the index holds every column the query needs, the rows need not be fetched at all.

