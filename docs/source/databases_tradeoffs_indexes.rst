Databases: Trade-offs, Indexes and Queries
==========================================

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
