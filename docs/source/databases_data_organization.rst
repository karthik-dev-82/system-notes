Databases: How Data Is Organized, with Examples
===============================================

Part of the :doc:`databases_postgresql_mongodb_redis` guide: how each database lays out the same data, and worked examples using the country dataset.

How Data is Organized: The Kitchen Systems Analogy
-----------------------------------------------------------

PostgreSQL: Like a Michelin-Star Kitchen (Precise & Planned)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

In a professional kitchen, everything is organized in stations that
work together:

.. uml::

   !theme plain
   entity "Countries Table\n(Main Recipes)" as countries #LightGreen {
     * id : number (PK)
     --
     name : text
     population : number
     region : text
     currency_code : text
   }
   entity "Capitals Table\n(Special Ingredients)" as capitals #LightBlue {
     * id : number (PK)
     --
     * country_id : number (FK)
     name : text
     population : number
     latitude : number
     longitude : number
   }
   countries ||--o{ capitals : "country owns\ncapital"
   note right of capitals #LightSalmon
     Foreign Key (FK):
     Like a recipe instruction that says
     "Use ingredients from Container #5"
     It points to another table!
   end note
   note left of countries #GreenYellow
     Primary Key (PK):
     Like a unique container number
     No two containers can have
     the same ID
   end note

Key concepts (kitchen translation):

* **Primary Key (PK):** the container number -- each recipe has a
  unique ID
* **Foreign Key (FK):** a reference note saying "use ingredients from
  container #5"
* **Index:** like labels on shelves -- helps find ingredients fast
* **View:** a combined menu showing dishes with their full ingredient
  lists
* **Transaction:** either the whole dish succeeds or gets thrown out
  -- no half-cooked meals!

Real example from our dataset:

.. code-block:: text

   -- Countries table (20 recipes)
   id | name    | population | region   | currency_code
   1  | USA     | 331900000  | Americas | USD
   2  | China   | 1439323776 | Asia     | CNY
   3  | Germany | 83000000   | Europe   | EUR

   -- Capitals table (20 special ingredients, each linked to a country)
   id | country_id | name          | population
   1  | 1          | Washington DC | 692683
   2  | 2          | Beijing       | 21540000
   3  | 3          | Berlin        | 3600000

MongoDB: Like a Food Truck Menu (Flexible & Complete)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each menu board shows a *complete* dish with all its components:

.. code-block:: json

   {
     "name": "United States",
     "iso_code": "US",

     "capital": {
       "name": "Washington D.C.",
       "coordinates": {"lat": 38.9, "lng": -77.0},
       "population": 692683,
       "timezone": "America/New_York"
     },

     "demographics": {
       "population": 331900000,
       "primary_language": "English",
       "languages": ["English", "Spanish", "Chinese"]
     },

     "geography": {
       "area_km2": 9833517.00,
       "region": "Americas",
       "borders": ["CA", "MX"]
     },

     "economy": {
       "currency": {"code": "USD", "name": "US Dollar"},
       "gdp_per_capita": 65298.73,
       "major_industries": ["Technology", "Finance", "Healthcare"]
     }
   }

Think of it like:

* Each country is a complete menu board describing one special dish
* You can add new ingredients (fields) to any dish without changing
  others
* No need to check multiple stations -- everything's on one board
* Perfect for when each "dish" (country) is unique

Real structure from our dataset:

* 20 complete documents (one per country)
* Each includes demographics, geography, economy, and capital -- all
  nested inside
* Capital info is embedded (not in a separate collection)
* Arrays store lists: languages, borders, industries

Redis: Like a Fast Food Counter (Speed-Optimized Bins)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Everything organized in quick-access structures for instant service:

**Bins (Hashes) -- quick facts:**

.. code-block:: text

   country:US -> {name: "USA", pop: 331900000, capital: "DC", region: "Americas"}
   country:CN -> {name: "China", pop: 1439323776, capital: "Beijing", region: "Asia"}
   country:DE -> {name: "Germany", pop: 83000000, capital: "Berlin", region: "Europe"}

**Leaderboard (sorted set) -- rankings by score:**

.. code-block:: text

   population_ranking -> [CN: 1439323776, IN: 1380004385, US: 331900000, ...]
   gdp_ranking -> [CH: 81867.46, NO: 75420.35, US: 65298.73, ...]

**Combos (sets) -- groupings:**

.. code-block:: text

   region:Europe -> {DE, GB, FR, IT, ES, NL}
   region:Asia -> {CN, JP, IN, ID, PK, BD, VN, TH}
   language:English -> {US, GB, CA, AU, IN}
   currency:EUR -> {DE, FR, IT, ES, NL, AT, BE, FI}

**Queue (list) -- ordered items:**

.. code-block:: text

   capitals:all -> ["Washington D.C.", "Beijing", "Tokyo", "Delhi", ...]

**Cached values (strings with expiration):**

.. code-block:: text

   stats:total_countries -> "20"
   cache:euro_countries_count -> "10" (expires in 1 hour)

Think of it like:

* **Hashes:** quick-grab bins with country facts
* **Sorted Sets:** popularity rankings (updated in real-time)
* **Sets:** meal combos (Europe combo, Asia combo, etc.)
* **Lists:** order queues (first in, first out)
* **TTL (Time To Live):** like food that expires -- cached data
  auto-deletes

See :doc:`db_redis_structures_interactive` to run hashes, sorted
sets, sets, and a TTL cache yourself against the live country data --
including watching a key actually expire and confirming it never
comes back.

Real-World Examples Using Our Country Data
--------------------------------------------------

Example 1: Finding Countries by Region (Professional Kitchen)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The scenario:** a chef needs to make dishes from all European
countries. That means combining data from *both* stations shown
earlier -- ``countries`` and ``capitals`` -- via a ``JOIN``.

.. code-block:: sql

   -- PostgreSQL query (combining two stations)
   SELECT
       c.name AS country,
       c.population AS country_pop,
       cap.name AS capital,
       cap.population AS capital_pop
   FROM countries c
   JOIN capitals cap ON c.id = cap.country_id
   WHERE c.region = 'Europe'
   ORDER BY c.population DESC;

   -- Results from our dataset:
   -- Germany (83M) -> Berlin (3.6M)
   -- United Kingdom (68M) -> London (9M)
   -- France (65M) -> Paris (2.2M)
   -- Italy (60M) -> Rome (2.8M)

Why PostgreSQL? Countries take an ingredient (the capital) from a
separate station, so the query needs to cross-reference stations
(``JOIN``) -- and the foreign key means there's no risk of a capital
with no matching country.

Example 2: Complete Country Profile (Food Truck)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The scenario:** a customer wants to know everything about Japan --
all on one menu board!

.. code-block:: json

   {
     "name": "Japan",
     "iso_code": "JP",

     "capital": {
       "name": "Tokyo",
       "coordinates": {"lat": 35.6, "lng": 139.7},
       "population": 14000000,
       "timezone": "Asia/Tokyo"
     },

     "demographics": {
       "population": 126000000,
       "primary_language": "Japanese",
       "languages": ["Japanese"]
     },

     "geography": {
       "area_km2": 377975.00,
       "region": "Asia",
       "subregion": "Eastern Asia",
       "borders": [],
       "coastline_km": 29751
     },

     "economy": {
       "currency": {"code": "JPY", "name": "Japanese Yen"},
       "gdp_per_capita": 42928.92,
       "major_industries": ["Automotive", "Electronics", "Robotics"]
     }
   }

.. code-block:: javascript

   // Simple query - grab the whole menu board!
   db.countries.findOne({ name: "Japan" })

   // Or find all Asian countries with their complete info
   db.countries.find({ "geography.region": "Asia" })

Why MongoDB? Everything about Japan is on one menu board -- easy to
grab and display the complete "dish" with no need to visit multiple
stations. Perfect for APIs that return complete objects.

Example 3: Population Rankings (Fast Food Counter)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The scenario:** show me the top 5 most populous countries
*instantly*!

.. code-block:: text

   # Redis query (instant!)
   ZREVRANGE population_ranking 0 4 WITHSCORES

   # Results (in milliseconds!):
   1. China -> 1,439,323,776
   2. India -> 1,380,004,385
   3. United States -> 331,900,000
   4. Indonesia -> 273,500,000
   5. Pakistan -> 220,900,000

   # What's USA's rank?
   ZREVRANK population_ranking US
   # Answer: 2 (3rd place, 0-indexed)

   # Countries with population between 100M-500M?
   ZRANGEBYSCORE population_ranking 100000000 500000000
   # -> [Japan, Mexico, Bangladesh, Brazil, Pakistan, Indonesia, USA]
   # (ZRANGEBYSCORE returns ascending order -- lowest score first)

Why Redis? The leaderboard is pre-computed and ready to serve -- no
calculation needed at query time. Perfect for dashboards and
real-time displays, with sub-millisecond response time.

Example 4: Currency Analysis (Combining Stations vs Complete Boards)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**PostgreSQL way (Professional Kitchen):**

.. code-block:: sql

   -- Count countries per currency (needs aggregation)
   SELECT
       currency_code,
       COUNT(*) as country_count,
       AVG(gdp_per_capita) as avg_gdp
   FROM countries
   GROUP BY currency_code
   ORDER BY country_count DESC;

   -- Results:
   -- EUR -> 8 countries (Germany, France, Italy, Spain, etc.)
   -- USD -> 1 country (United States)

**MongoDB way (Food Truck):**

.. code-block:: javascript

   // Aggregation pipeline - like preparing a combo meal
   db.countries.aggregate([
     {
       $group: {
         _id: "$economy.currency.code",
         countries: { $push: "$name" },
         count: { $sum: 1 },
         avg_gdp: { $avg: "$economy.gdp_per_capita" }
       }
     },
     { $sort: { count: -1 } }
   ])
   // Results show complete country lists per currency

**Redis way (Fast Food Counter):**

.. code-block:: text

   # Pre-built currency combos
   SMEMBERS currency:EUR
   # -> {DE, FR, IT, ES, NL, AT, BE, FI}

   SCARD currency:EUR
   # -> 8 (count instantly!)

   # Is Germany in the EUR combo?
   SISMEMBER currency:EUR DE
   # -> 1 (yes!)

Where Next
------------

:doc:`databases_postgresql_mongodb_redis` for the overview. Next: :doc:`databases_tradeoffs_indexes`.
