Databases: Practice and Quick Reference
=======================================

Part of the :doc:`databases_postgresql_mongodb_redis` guide: a learning path, practice challenges and a quick reference card.

.. contents:: On this page
   :local:
   :depth: 1

Learning Path: Level Up Your Database Skills!
------------------------------------------------------

.. uml::

   !theme plain
   start
   :Level 1: Beginner Explorer;<<#GreenYellow>>
   note right
     Learn basic queries
     - SELECT, find(), GET
   end note
   :Level 2: Data Detective;<<#LightGreen>>
   note right
     Master filtering
     - WHERE, conditions
     - Pattern matching
   end note
   :Level 3: Relationship Mapper;<<#LightBlue>>
   note right
     Understand connections
     - JOINs, nested docs
     - References
   end note
   :Level 4: Speed Racer;<<#LightSalmon>>
   note right
     Optimize performance
     - Indexes
     - Query plans
   end note
   :Level 5: Architecture Wizard;<<#LightGreen>>
   note right
     Choose the right tool
     - Design patterns
     - Trade-offs
   end note
   stop

Practice Challenges with Our Country Data!
--------------------------------------------------

Challenge 1: The Region Counter
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Question:** how many countries are in each region? Think: like
counting dishes on each menu section.

**PostgreSQL (Professional Kitchen):**

.. code-block:: sql

   SELECT region, COUNT(*) as country_count
   FROM countries
   GROUP BY region
   ORDER BY country_count DESC;

   -- Expected results from our 20-country dataset:
   -- Asia: 8 countries
   -- Europe: 6 countries
   -- Americas: 4 countries
   -- Africa: 2 countries

**MongoDB (Food Truck):**

.. code-block:: javascript

   db.countries.aggregate([
     {
       $group: {
         _id: "$geography.region",
         count: { $sum: 1 },
         countries: { $push: "$name" }
       }
     },
     { $sort: { count: -1 } }
   ])

**Redis (Fast Food Counter):**

.. code-block:: text

   # If pre-built combos exist:
   SCARD region:Asia     # -> 8
   SCARD region:Europe   # -> 6
   SMEMBERS region:Asia  # -> [CN, JP, IN, ID, PK, BD, VN, TH]

Challenge 2: The Population Detective
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Question:** find all countries with more people than Japan (126M).
Think: which dishes serve more portions than the "Japan special"?

**PostgreSQL:**

.. code-block:: sql

   SELECT name, population
   FROM countries
   WHERE population > 126000000
   ORDER BY population DESC;

   -- Answer: China, India, USA, Indonesia, Pakistan, Brazil

**MongoDB:**

.. code-block:: javascript

   db.countries.find(
     { "demographics.population": { $gt: 126000000 } },
     { name: 1, "demographics.population": 1 }
   ).sort({ "demographics.population": -1 })

**Redis:**

.. code-block:: text

   ZRANGEBYSCORE population_ranking 126000000 +inf

Challenge 3: The Capital Finder
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Question:** show all European countries with their capitals. Think:
list the European menu items with their special ingredients.

**PostgreSQL (best for this!):**

.. code-block:: sql

   SELECT
       c.name AS country,
       c.population,
       cap.name AS capital,
       cap.population AS capital_pop
   FROM countries c
   JOIN capitals cap ON c.id = cap.country_id
   WHERE c.region = 'Europe'
   ORDER BY c.population DESC;

**MongoDB (also good!):**

.. code-block:: javascript

   db.countries.find(
     { "geography.region": "Europe" },
     {
       name: 1,
       "demographics.population": 1,
       "capital.name": 1,
       "capital.population": 1
     }
   ).sort({ "demographics.population": -1 })

Challenge 4: The Currency Counter
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Question:** which currency is used by the most countries? Think:
which payment method do most restaurants accept?

**PostgreSQL:**

.. code-block:: sql

   SELECT
       currency_code,
       COUNT(*) as country_count
   FROM countries
   GROUP BY currency_code
   ORDER BY country_count DESC
   LIMIT 3;

   -- Answer: EUR used by 8+ countries (Germany, France, Italy, Spain...)

**MongoDB:**

.. code-block:: javascript

   db.countries.aggregate([
     {
       $group: {
         _id: "$economy.currency.code",
         count: { $sum: 1 },
         countries: { $push: "$name" }
       }
     },
     { $sort: { count: -1 } },
     { $limit: 3 }
   ])

Challenge 5: Top GDP Countries
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Question:** which 5 countries have the highest GDP per capita?
Think: which are the most expensive restaurants?

**PostgreSQL:**

.. code-block:: sql

   SELECT name, gdp_per_capita, currency_code
   FROM countries
   ORDER BY gdp_per_capita DESC
   LIMIT 5;

**MongoDB:**

.. code-block:: javascript

   db.countries.find(
     {},
     { name: 1, "economy.gdp_per_capita": 1, "economy.currency.code": 1 }
   ).sort({ "economy.gdp_per_capita": -1 }).limit(5)

**Redis (best for leaderboards!):**

.. code-block:: text

   # Top 5 instantly!
   ZREVRANGE gdp_ranking 0 4 WITHSCORES

Memory Tricks
------------------

Remember the database types:

* **PostgreSQL** = professional kitchen (precise recipes, everything
  measured)
* **MongoDB** = mobile food truck (menu boards, flexible daily
  specials)
* **Redis** = restaurant express counter (ready-to-serve, lightning
  fast)

Remember ACID:

* **Atomicity** = all ingredients or throw out the dish (complete or
  nothing)
* **Consistency** = chef follows food safety rules (always valid)
* **Isolation** = independent chef stations (no interference)
* **Durability** = dishes survive kitchen fires (permanent records)

Quick Reference Card
--------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 30 20 50

   * - Need
     - Use
     - Because
   * - Banking, financial transactions
     - PostgreSQL
     - Money must be exact (ACID)
   * - Blog posts, product catalogs
     - MongoDB
     - Flexible content, complete objects
   * - Leaderboards, session data
     - Redis
     - Need it now (sub-millisecond)
   * - Reports, complex analytics
     - PostgreSQL
     - Multi-table joins, aggregations
   * - API responses
     - MongoDB
     - Return complete documents
   * - Cached data, counters
     - Redis
     - Temporary, ultra-fast access

You're Ready to Explore!
------------------------------

Now you know:

* Three main database types (professional kitchen, food truck, fast
  food counter)
* When to use each one for your country data
* How data is organized (tables vs. documents vs. key-value)
* Basic queries for each database
* Trade-offs (speed vs. safety vs. flexibility)
* Real examples with a 20-country dataset

Next steps:

1. Start the databases: ``./start_databases.sh``
2. Connect and explore: ``./connect_databases.sh``
3. Try the practice challenges above
4. Experiment! Break things! Learn!
5. Compare how each database handles the same data

Quick test yourself:

* Need to find all European countries with capitals? -> PostgreSQL
  (``JOIN`` tables)
* Need complete info about one country instantly? -> MongoDB (one
  document)
* Need top 5 most populous countries ranked? -> Redis (sorted set,
  instant!)

**Remember:** every database is a kitchen tool. Just like you wouldn't
use a whisk for everything, you pick the right database for each job!

Where Next
------------

:doc:`databases_postgresql_mongodb_redis` for the overview. Previous: :doc:`databases_tradeoffs_indexes`.
