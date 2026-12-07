APT vs Snap: Play With It
=============================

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

Installing software is like getting food. **APT** is cooking at home from
a shared pantry: every recipe uses the same jars of flour and sugar. **Snap**
is a delivered meal kit: each box arrives sealed with every ingredient
inside, even the salt. Both put an app on your computer. They differ in
what gets *shared* and what gets *sealed off*.

.. list-table:: Terms used here
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **APT**
     - The Advanced Package Tool, the package manager on Debian and Ubuntu
     - A shared supply room: programs borrow parts from common shelves
   * - **Snap**
     - A newer packaging format where an app ships together with what it needs
     - A lunchbox: the meal arrives with its own cutlery
   * - **Library**
     - Reusable code that many programs borrow instead of each carrying a copy (``libc`` is the C standard library, ``libssl`` is the library for encrypted connections)
     - A public library book many people borrow instead of each buying a copy
   * - **Sandbox**
     - A locked room an app runs inside so it can only touch what you allow
     - A fenced playground: play freely, but you cannot leave it

.. note::

   The sizes in the animation are made-up units. The ~70 MB and ~250 MB Firefox
   figures further down are the example numbers from the source notes, not a
   benchmark.

Play With It
------------------

Three tabs. Tab 1 installs apps and shows what gets downloaded. Tab 2
spoils a library and shows who breaks. Tab 3 asks five questions and
leans one way. Use the speed control and Pause to read each step.

.. raw:: html

   <iframe id="aptViz" src="_static/apt_vs_snap_visualizer.html"
           title="APT vs Snap: Play With It visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('aptViz');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'aptViz' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

The visualizer reads best wide;
`open it in a full window <_static/apt_vs_snap_visualizer.html>`__.


How APT Works: The Shared Pantry
-------------------------------------

APT keeps one copy of each library and lets every program use it. The
libraries are the jars. Programs are the recipes.

.. uml::

   !theme plain
   rectangle "Firefox" as ff #LightBlue
   rectangle "Email" as em #LightBlue
   rectangle "libssl" as ssl #LightGreen
   rectangle "libc" as c #LightGreen
   ff --> ssl
   ff --> c
   em --> ssl
   em --> c
   note right of c
     Shared pantry
     (..)
     One copy of each jar
     Many programs use it
   end note

What happens on ``sudo apt install firefox``:

#. APT reads the recipe: Firefox needs this set of libraries.
#. It checks your pantry and notices what you already have.
#. It downloads only what is missing, plus Firefox itself.
#. Everything shares the same jars.

**The result:** a small download and a fast start, but everything is
connected.

Things to try in tab 1:

#. In APT mode install Firefox, then Email. The second install **skips**
   ``libssl`` and ``libc`` and downloads almost nothing. That is the pantry
   paying off.
#. Install Spotify next. It needs ``libpython``, the one jar the pantry
   lacks, so only that jar and the app get downloaded.
#. Switch to Snap and do the same three installs. Compare "Downloaded so
   far" and "Disk used". Every box brings its own copies, so the counts
   climb faster.

How Snap Works: The Meal Kit
---------------------------------

Snap puts each program in its own sealed container. Nothing is shared.

.. uml::

   !theme plain
   rectangle "Firefox box" as b1 #LightBlue
   rectangle "Email box" as b2 #LightBlue
   rectangle "libssl copy 1" as s1 #LightGreen
   rectangle "libc copy 1" as c1 #LightGreen
   rectangle "libssl copy 2" as s2 #LightGreen
   rectangle "libc copy 2" as c2 #LightGreen
   b1 --> s1
   b1 --> c1
   b2 --> s2
   b2 --> c2
   note bottom of c1
     Each box is sealed
     (..)
     Its own copies
     Nothing shared
   end note

What happens on ``sudo snap install firefox``:

#. Snap downloads the complete sealed box.
#. The box holds Firefox and all the ingredients it needs.
#. Snap creates a sandbox around it.
#. The box lives apart from everything else.

**The result:** a bigger download, but safer and fully isolated.

**The sandbox** is a playroom with locked doors. A snap can use its own
ingredients, open files you give it permission for, and talk to other
programs only through named doors called interfaces. The kid cannot mess
up the rest of the house.

Break a Jar
------------------

Tab 2 has all three apps installed in both styles.

#. Click ``libc`` in the APT pantry. Every app that uses it goes down
   together, because they all borrow the same jar.
#. Click ``libc`` inside one snap box. Only that app fails. The other
   boxes carry their own copy.

This is the whole trade in one picture. **Sharing saves space but
spreads damage. Sealing costs space but contains it.**

Side by Side
------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 24 38 38

   * - Question
     - APT
     - Snap
   * - Download (Firefox example)
     - About 70 MB
     - About 250 MB
   * - Disk
     - Efficient, libraries shared
     - Uses more, everything included
   * - Startup
     - Fast (about 0.5 s)
     - Slower the first time (2 to 3 s) while the sandbox is set up
   * - Updates
     - You run them
     - Automatic, checked four times a day
   * - Security
     - Connected to the system
     - Sandboxed and isolated
   * - Versions
     - One at a time
     - Several can coexist
   * - If it breaks
     - Might affect other apps
     - Only that app breaks

When to Use Which
-----------------------

**Use APT when:** you want the fastest, leanest system; you are
installing system tools and terminal utilities; you like managing
updates yourself; disk space is limited.

**Use Snap when:** you want automatic updates; you need the newest
version; you want isolation; you install from different sources.

**Most people use both.** System stuff goes through APT (lightweight and
fast), user apps through Snap (safe and auto-updated). Tab 3 turns this
into five questions.

Commands
---------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 50 50

   * - APT
     - Snap
   * - ``sudo apt update`` checks what is new in the store
     - ``snap find app`` searches for apps
   * - ``sudo apt install app`` gets an app
     - ``sudo snap install app`` gets an app
   * - ``sudo apt upgrade`` updates everything you have
     - ``snap list`` shows what you have
   * - ``sudo apt remove app`` removes an app
     - ``snap refresh`` updates (it also auto-updates)
   * -
     - ``sudo snap remove app`` removes an app

**Which one installed my app?**

.. code-block:: bash

   which firefox                         # shows the path
   snap list | grep firefox              # is it a snap?
   apt list --installed | grep firefox   # is it from APT?

Troubleshooting
---------------------

* **APT, dependency problems.** One ingredient is the wrong version.
  Run ``sudo apt --fix-broken install``.
* **Snap, the app cannot see my files.** The sandbox is too strict. Give
  it permission with ``snap connect``.

What the Animation Simplifies
----------------------------------

* Real libraries are far more numerous, and apps share many of them. The
  animation uses three jars and three apps to keep the idea visible.
* Sizes are invented units. Real snaps can share some content through
  other mechanisms; the notes this page is built from describe snaps as
  fully self-contained, and so does the animation.
* The "which one" tab is a rule of thumb from the comparison table, not
  a verdict about your machine.

Remember
------------

#. APT is a shared pantry: small, fast, everything connected.
#. Snap is a meal kit: bigger, safer, each app independent.
#. Sharing spreads damage, sealing contains it.
#. Both are good tools. Use the right one for the job, and often both.

See Also
--------------

:doc:`conan_package_manager` for a package manager that resolves
dependencies for C++ projects. :doc:`developer_commands` and
:doc:`system_monitoring_commands` for everyday shell tools.
