Bitcoin Mining: Play With It
==============================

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

"Miners verify transactions" and "mining uses hard math puzzles" are
easy to read past without ever seeing what actually happens. This
widget runs the real algorithm -- genuine SHA-256, computed live in
your browser, no simulation -- at a small enough difficulty to watch
it happen in seconds instead of the ten minutes a real Bitcoin block
takes across the whole network.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Hash (SHA-256)**
     - A fixed-size fingerprint of data. Change the data and the fingerprint changes
     - A tamper-evident seal
   * - **Block**
     - A group of data recorded together with the previous block's hash
     - A page in a ledger
   * - **Proof-of-work**
     - Searching for a nonce that gives a hash meeting the difficulty
     - Rolling dice until you hit a target
   * - **Nonce**
     - The number tried over and over in that search
     - The guess
   * - **Difficulty**
     - How demanding the hash target is (bits here)
     - How rare a winning roll is

Play With It
------------------

A small blockchain gets mined in front of you, one block at a time.
Once it's built, edit an old block's data and watch its hash change
instantly, its validity flip to red, and the block after it break too
-- even though you never touched that one. Then hit "Repair" and watch
the widget actually redo the proof-of-work to fix it, one block at a
time, cascading forward exactly the way a real rewrite would have to.

.. raw:: html
   :file: _static/bitcoin_mining_widget.html

Things to Try
--------------

* Press **Mine Next Block** a few times and watch the search.
* Edit an old block's data and watch its hash change and the next block break too.
* Press **Repair (re-mine) This Block** and watch work cascade forward.
* Raise the difficulty and see how long mining takes.

Why Tampering Is Expensive, Not Just Detected
-------------------------------------------------------

The important thing this widget makes concrete: catching a tampered
block is free (recompute a hash, compare two strings), but *fixing*
one costs real, unavoidable work. Every block after the tampered one
has to be re-mined too, because each one's validity depends on
correctly recording the hash of the block before it:

.. list-table::
   :header-rows: 1
   :widths: 30 35 35

   * - Action
     - Cost
     - Why
   * - Detecting the tamper
     - Instant
     - Just recompute one hash and compare it to what the next block
       recorded
   * - Fixing the tampered block
     - One proof-of-work search
     - Its data changed, so its old nonce no longer produces a
       qualifying hash -- a new one has to be found
   * - Fixing every block after it
     - One proof-of-work search *each*
     - Each one recorded the *previous* hash, which just changed --
       so each one is now broken too, all the way to the end

Scale this up to real Bitcoin's difficulty and block count, and
"rewrite the last 6 blocks" stops being a five-second click and
becomes a race against the combined computing power of every other
miner on the network still extending the real chain -- which is what
the 51% in "51% attack" actually refers to.

See Also
-------------

For the plain-language overview of the whole system -- distributed
ledgers, transaction broadcasting, and how Zcash's privacy model
compares -- see :doc:`bitcoin_distributed_ledgers_zcash`.
