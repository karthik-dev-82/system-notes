Databases: The Ultimate Guide for Young Engineers
=======================================================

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

What's a Database Anyway?
-------------------------------

Think of a database as a super-organized filing system for
information. Just like you might organize your:

* Books by author and genre
* Art supplies by type and color
* Science experiments by date and result

Databases do the same thing, but for computers!

Our Practice Dataset: World Countries
-------------------------------------------

Throughout this guide, we'll use example data about 20 countries from
around the world. Think of it as a digital encyclopedia that includes:

What we know about each country:

* **Demographics:** how many people live there? What languages do
  they speak?
* **Geography:** how big is it? Which continent? What countries
  border it?
* **Economy:** how wealthy? What currency? What do they produce?
* **Capital City:** where is it? What's its population? What
  timezone?

Example countries in our dataset:

* United States (331 million people, Americas region)
* China (1.4 billion people, Asia region)
* Germany (83 million people, Europe region)
* Brazil (212 million people, Americas region)
* And 16 more!

See :doc:`db_country_dataset` for the full table -- all 20 countries,
every field, in one place.

This dataset is useful for learning because it:

* Uses realistic, relatable numbers
* Shows different types of information (numbers, text, lists,
  locations)
* Demonstrates relationships (countries -> capitals, regions ->
  countries)
* Stays the same across all three databases, so you can compare them
  directly

Now let's see how each database type stores this country information
differently...

The Three Database Types: A Kitchen/Restaurant Analogy
-------------------------------------------------------------

Imagine three different types of food establishments, each organized
for different purposes:

PostgreSQL = Professional Kitchen with Recipe Cards
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Everything measured, organized by station, recipes cross-reference
ingredients.

.. uml::

   !theme plain
   package "Professional Kitchen (PostgreSQL)" #LightGreen {
     rectangle "Recipe Cards Station\nCountries Table" as countries #GreenYellow
     rectangle "Ingredients Station\nCapitals Table" as capitals #GreenYellow

     countries -down-> capitals : Recipe references\ningredients list
   }
   note right of capitals #LightBlue
     Kitchen Rules:
     Every ingredient must
     belong to a valid recipe
   end note
   note bottom of countries #LightSalmon
     Contains: ID, Name,
     Population, Region
   end note
   note bottom of capitals #LightSalmon
     Contains: ID, Country_ID,
     Name, Population
   end note

Why it's like a professional kitchen:

* Every ingredient (data) has a precise measurement and location
* Recipe cards (indexes) help chefs find things instantly
* Strict food safety rules (constraints) about what goes where
* Different stations work together (joins) to create the final dish
* If one step fails, the whole dish is remade (transactions)

Real-world example with our data:

.. code-block:: sql

   -- Find all Asian countries and their capitals
   SELECT countries.name, countries.population, capitals.name AS capital
   FROM countries
   JOIN capitals ON countries.id = capitals.country_id
   WHERE countries.region = 'Asia';

MongoDB = Food Truck Menu
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each dish is complete on its own, flexible daily specials.

.. uml::

   !theme plain
   package "Food Truck (MongoDB)" #LightBlue {
     rectangle "USA Special Board" as usa #GreenYellow
     rectangle "Japan Special Board" as japan #GreenYellow
   }
   note right of usa #LightSalmon
     Country: USA
     Population: 331M
     Region: Americas
     Capital: Washington DC
     Languages: English, Spanish
   end note
   note right of japan #LightSalmon
     Country: Japan
     Population: 126M
     Region: Asia
     Capital: Tokyo
     Extra: Island nation
   end note

Why it's like a food truck:

* Each menu board tells you everything about one dish
* No two dishes need the same recipe format
* Easy to add new ingredients or change the dish daily
* Self-contained -- you don't need to check multiple stations
* Great for creative, flexible menus that change often

Real-world example with our data:

.. code-block:: json

   // One document = one complete "dish" (country)
   {
     "name": "Germany",
     "demographics": {
       "population": 83000000,
       "languages": ["German", "Turkish", "Kurdish"]
     },
     "capital": {
       "name": "Berlin",
       "population": 3600000
     },
     "economy": {
       "currency": "EUR",
       "major_industries": ["Automotive", "Engineering", "Chemicals"]
     }
   }

Redis = Fast Food Counter
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Everything's in quick-grab bins, optimized for speed, popular items
ready.

.. uml::

   !theme plain
   package "Fast Food Counter (Redis)" #LightSalmon {
     rectangle "Quick-Grab Bins" as bins #GreenYellow
     rectangle "Customer Leaderboard" as leaderboard #GreenYellow
     rectangle "Combo Meals" as combos #GreenYellow
   }
   note right of bins #LightBlue
     USA: pop=331M
     Japan: pop=126M
     Germany: pop=83M
   end note
   note right of leaderboard #LightBlue
     1. China (1.4B)
     2. India (1.4B)
     3. USA (331.9M)
     4. Indonesia (273.5M)
   end note
   note right of combos #LightBlue
     Americas: USA, Brazil
     Asia: China, Japan
     Europe: Germany, France
   end note

Why it's like a fast food counter:

* Everything designed for speed -- customers want food *now*
* Popular items kept ready in warming trays (cache)
* Simple menu boards show rankings and combos instantly
* Items expire (TTL) if they sit too long
* Great for high-volume, quick service

Real-world example with our data:

.. code-block:: text

   # Instant lookup - like grabbing a burger
   HGET country:US population  # -> 331900000 (in <1 millisecond!)

   # Check the popularity leaderboard
   ZREVRANGE population_ranking 0 4  # -> Top 5 countries instantly

   # Is Germany in the Europe combo?
   SISMEMBER region:Europe DE  # -> YES! (instant answer)

Quick Comparison Table
------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 18 27 27 28

   * - Aspect
     - Professional Kitchen (PostgreSQL)
     - Food Truck (MongoDB)
     - Fast Food (Redis)
   * - Organization
     - Separate stations, strict recipes
     - Complete dishes on boards
     - Quick-grab bins
   * - Flexibility
     - Fixed recipes
     - Daily specials vary
     - Limited menu
   * - Speed
     - Takes time to plate (10-50ms)
     - Moderate (5-20ms)
     - Lightning fast (<1ms)
   * - Best For
     - Complex multi-course meals
     - Creative, flexible dishes
     - Popular items, quick service
   * - Our Data Example
     - Countries + Capitals tables
     - Complete country documents
     - Country lookups + rankings

When to Use Each Database
--------------------------------

.. uml::

   !theme plain
   start
   :Need to store data?;
   if (Need SUPER SPEED?) then (yes)
     :Use REDIS;<<#LightSalmon>>
     note right
       Examples:
       - Game leaderboards
       - Shopping cart
       - Recently viewed items
     end note
     stop
   else (no)
     if (Data has lots of\nconnections?) then (yes)
       :Use POSTGRESQL;<<#LightGreen>>
       note right
         Examples:
         - School records
         - Banking systems
         - Social networks
       end note
       stop
     else (no)
       :Use MONGODB;<<#GreenYellow>>
       note right
         Examples:
         - Blog posts
         - Product catalogs
         - User profiles
       end note
       stop
     endif
   endif

The Parts
------------

The overview introduces the three databases and when to use each. The parts below go deeper.

* :doc:`databases_data_organization`: how each database organises data, and worked examples
* :doc:`databases_tradeoffs_indexes`: ACID, speed and flexibility, indexes, queries and performance
* :doc:`databases_practice`: a learning path, practice challenges and a quick reference

.. toctree::
   :maxdepth: 1
   :hidden:

   databases_data_organization
   databases_tradeoffs_indexes
   databases_practice
