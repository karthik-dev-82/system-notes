Databases: Trade-offs, Indexes and Queries
==========================================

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

Part of the :doc:`databases_postgresql_mongodb_redis` guide: what each database gives up for speed or flexibility, how indexes work, and what queries look like.

.. contents:: On this page
   :local:
   :depth: 1

ACID vs Speed vs Flexibility: The Trade-offs
------------------------------------------------------

Think about different types of food service and what they prioritize:

.. uml::

   !theme plain
   rectangle "Michelin Restaurant\n(PostgreSQL)" as pg #LightGreen {
     note
       1. Check ingredients
       2. Reserve ingredients
       3. Cook dish
       4. Plate beautifully
       ..
       ALL steps must succeed!
       If any fails, undo everything
     end note
   }
   rectangle "Food Truck\n(MongoDB)" as mongo #LightBlue {
     note
       Serve custom orders quickly
       Flexible recipes
       ..
       Speed & Flexibility wins!
     end note
   }
   rectangle "Fast Food Counter\n(Redis)" as redis #LightSalmon {
     note
       Grab from warming tray
       Serve in seconds
       ..
       SPEED IS EVERYTHING!
     end note
   }

Understanding ACID (Professional Kitchen Rules)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

ACID is the set of rules a Michelin-star kitchen follows:

* **Atomicity** = all or nothing cooking. Either the *whole* dish
  succeeds, or you start over. Example: if you burn the sauce, throw
  out the whole plate, don't serve it half-done.
* **Consistency** = correct recipes always followed. Every dish
  follows food safety rules. Example: chicken must reach 165F -- no
  exceptions.
* **Isolation** = independent chef stations. Two chefs can work
  simultaneously without interfering. Example: Chef A making pasta
  doesn't mess up Chef B's steak.
* **Durability** = dishes survive kitchen crashes. Once a dish is
  served, the order is permanently recorded. Example: even if the
  kitchen catches fire, the receipt shows what you ordered.

Real example with our data:

.. code-block:: sql

   -- Add a new country and its capital together (must both succeed!)
   BEGIN TRANSACTION;
     INSERT INTO countries (id, name, population, region, currency_code)
       VALUES (21, 'Kenya', 53800000, 'Africa', 'KES');
     INSERT INTO capitals (id, country_id, name, population)
       VALUES (21, 21, 'Nairobi', 4397073);
   COMMIT;

   -- If EITHER insert fails, BOTH are cancelled!
   -- No capital left pointing at a country that doesn't exist.

See :doc:`db_acid_transaction_interactive` to run this exact Kenya +
Nairobi example yourself -- force the capital insert to fail on
purpose, with and without the transaction, and watch what's left
behind either way.

Flexibility Over Perfection (Food Truck Style)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

MongoDB is like a creative food truck:

* Recipes can vary (flexible schema)
* Quick to adapt the menu (no strict rules)
* Sometimes takes a moment to update the menu board (replica lag, if
  you're reading from a secondary)
* Great for rapid changes and experimentation

Trade-off: speed and flexibility vs. strict, enforced structure.

Speed Over Everything (Fast Food)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Redis is like a fast food counter:

* Everything in memory (warming trays) for instant access
* Pre-computed rankings (leaderboards ready to display)
* Items might expire (TTL) if they sit too long
* If power goes out, some data could be lost (unless saved to disk)

Trade-off: ultimate speed vs. some data-persistence risk.

The Index Magic Trick (Finding Ingredients Fast!)
------------------------------------------------------------

Imagine you're a chef looking for paprika in a huge warehouse kitchen:

**Without an index (no labels on shelves):**

.. uml::

   !theme plain
   rectangle "Warehouse Kitchen with 10,000 ingredient bins" {
     actor "Chef" as chef
     rectangle "Bin 1: Salt" as p1
     rectangle "Bin 2: Pepper" as p2
     rectangle "..." as dots
     rectangle "Bin 9,999: Cumin" as p9999
     rectangle "Bin 10,000: Paprika" as paprika #LightGreen

     chef -down-> p1 : "Check bin 1..."
     p1 -down-> p2 : "Not here..."
     p2 -down-> dots : "Keep looking..."
     dots -down-> p9999 : "Still searching..."
     p9999 -down-> paprika : "Finally found!"
   }
   note bottom
     Checked ALL 10,000 bins!
     Takes 30 minutes!
     Chef is exhausted!
   end note

**With an index (alphabetical shelf labels):**

.. uml::

   !theme plain
   actor "Chef" as chef
   rectangle "Spice Directory" as map #GreenYellow
   rectangle "Paprika\nAisle 4" as paprika #LightGreen
   chef -down-> map : Looking for\nPaprika
   map -down-> paprika : Found instantly!
   note right of map #LightBlue
     A-C: Aisle 1
     D-K: Aisle 2
     L-O: Aisle 3
     P-R: Aisle 4
     S-Z: Aisle 5
   end note
   note bottom of paprika #LightSalmon
     Checked ONLY Aisle 4
     Found in 30 seconds!
   end note

How Indexes Work in Our Database
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: sql

   -- Without index: scans all 20 countries (slow)
   SELECT * FROM countries WHERE region = 'Europe';

   -- Create an index (like adding shelf labels)
   CREATE INDEX idx_countries_region ON countries(region);

   -- Now queries are instant! Goes straight to the "Europe shelf"
   SELECT * FROM countries WHERE region = 'Europe';
   -- 25x faster!

The trade-off:

* Finding ingredients is much faster (``SELECT`` queries)
* Organizing takes time when adding new items (``INSERT``/``UPDATE``
  slower)
* Takes up storage space (like having a directory book)

Kitchen analogy: an index is the alphabetical directory on the wall.
Without one, you're searching every bin one by one. The directory
helps you find things fast, but you have to keep it updated whenever
items move.

See :doc:`db_index_scan_interactive` to run this exact trade-off
yourself against the live 20-country dataset -- same query, both
ways, with the real step counts side by side.

Types of Indexes in Our Dataset
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: sql

   -- Our PostgreSQL database has these "directories":
   CREATE INDEX idx_countries_region ON countries(region);
   -- -> Quick lookup: "All Asian countries"

   CREATE INDEX idx_countries_population ON countries(population);
   -- -> Quick lookup: "Countries with >100M people"

   CREATE INDEX idx_countries_gdp ON countries(gdp_per_capita);
   -- -> Quick lookup: "Wealthiest countries"

Real-world performance:

* Without indexes: find all European countries -> 50ms
* With indexes: find all European countries -> 2ms
* That's 25x faster!

Query Examples (Like Asking Questions)
--------------------------------------------

PostgreSQL: Structured Questions
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: sql

   -- "Show me all European countries with over 50 million people,
   --  sorted by population"
   SELECT name, population, capital
   FROM countries
   WHERE region = 'Europe'
     AND population > 50000000
   ORDER BY population DESC;

Think of it like:

* ``SELECT`` = "I want to know about..."
* ``FROM`` = "Look in this section..."
* ``WHERE`` = "But only if..."
* ``ORDER BY`` = "Sort them by..."

MongoDB: Flexible Questions
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: javascript

   // "Find all Asian countries, and for each one,
   //  show me all their languages"
   db.countries.find(
     { 'geography.region': 'Asia' },
     { name: 1, 'demographics.languages': 1 }
   )

Think of it like: the first ``{}`` is "where to look" (the filter),
and the second ``{}`` is "what to show me" (the fields).

Redis: Lightning Questions
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   # "What's the USA's rank in population?"
   ZREVRANK population_ranking US
   # Answer: 2 (3rd place, 0-indexed)

   # "Is Germany in Europe?"
   SISMEMBER region:Europe DE
   # Answer: 1 (yes!)

   # "Get Japan's GDP instantly"
   HGET country:JP gdp_per_capita
   # Answer: 42928.92 (in milliseconds!)

The Performance Olympics
------------------------------

.. uml::

   !theme plain
   participant "PostgreSQL\n(The Analyst)" as pg #LightGreen
   participant "MongoDB\n(The Flexible Athlete)" as mongo #LightBlue
   participant "Redis\n(The Sprinter)" as redis #LightSalmon

   == Simple Lookup ==
   pg -> pg : 10-50ms\n(Need to join tables)
   mongo -> mongo : 5-20ms\n(Grab document)
   redis -> redis : <1ms\nINSTANT!

   == Complex Analysis ==
   pg -> pg : Fast!\n(Built for this)
   mongo -> mongo : OK\n(Aggregation pipeline)
   redis -> redis : Not ideal\n(Keep it simple)

   == Flexibility ==
   pg -> pg : Rigid\n(Schema required)
   mongo -> mongo : Super flexible!\n(Any structure)
   redis -> redis : Simple structures\n(Speed focus)

Where Next
------------

:doc:`databases_postgresql_mongodb_redis` for the overview. Previous: :doc:`databases_data_organization`. Next: :doc:`databases_practice`.
