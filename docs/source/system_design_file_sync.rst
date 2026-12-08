System Design Case 6: File Sync
===============================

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

     div.document div.admonition {
       background: #f7f6f2;
       border: 1px solid #cdd6cc;
       border-left: 4px solid #a67c1f;
       border-radius: 4px;
       padding: 14px 18px;
       margin: 4px 0 22px;
     }
     div.document div.admonition p.admonition-title {
       font-weight: 700;
       color: #a67c1f;
       margin: 0 0 8px;
       font-size: 0.72rem;
       letter-spacing: 0.06em;
       text-transform: uppercase;
     }
     div.document div.admonition p:last-child { margin-bottom: 0; }
     div.document div.admonition.warning,
     div.document div.admonition.attention,
     div.document div.admonition.caution { border-left-color: #b0432a; }
     div.document div.admonition.warning p.admonition-title,
     div.document div.admonition.attention p.admonition-title,
     div.document div.admonition.caution p.admonition-title { color: #b0432a; }
     div.document div.admonition.tip,
     div.document div.admonition.hint,
     div.document div.admonition.important { border-left-color: #3d5c3d; }
     div.document div.admonition.tip p.admonition-title,
     div.document div.admonition.hint p.admonition-title,
     div.document div.admonition.important p.admonition-title { color: #3d5c3d; }
   </style>

This is one of the worked cases from :doc:`system_design`. That page explains the five-step method and the toolkit, and defines terms such as QPS, fan-out and idempotent.

**Task:** design a Dropbox-style service that keeps a user's files
identical across their devices, with sharing, version history and offline
support.

**Analogy:** moving house with numbered boxes. If every box is re-labelled
whenever you add one item, the movers carry everything again. If boxes
keep their labels, only the changed box moves.

Play With It
------------

A sixth visualizer with the same six-tab shape. All numbers are
illustrative assumptions.

.. raw:: html

   <iframe id="sdViz6" src="_static/system_design_filesync_visualizer.html"
           title="File sync visualizer"
           style="width:100%; height:900px; border:1px solid #cdd6cc; border-radius:4px; background:#eef1ee;"
           loading="lazy"></iframe>
   <script>
   window.addEventListener('message', function (e) {
     var f = document.getElementById('sdViz6');
     if (f && e.source === f.contentWindow && e.data && e.data.vizId === 'sdViz6' && e.data.vizHeight) {
       f.style.height = (e.data.vizHeight + 2) + 'px';
     }
   });
   </script>

`Open it in a full window <_static/system_design_filesync_visualizer.html>`__.

Tab 1: Size It
--------------

Two bills dominate: **storage** and **upload traffic**. Re-sending whole
files after every edit is wasteful when an edit changes only a small part.
Splitting files into chunks, and storing identical chunks once, cuts both.
The saving shrinks as the share of a file changed by one edit grows.

Tab 2: Chunks and Dedup
-----------------------

Each chunk is labelled by a **fingerprint**, a hash of its content. The
client sends only chunks whose fingerprint the server lacks.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 28 36 36

   * - Chunking
     - Insert bytes at the start
     - Weak spot
   * - Fixed size
     - Everything shifts, every chunk changes
     - A tiny edit resends the whole file
   * - Content-defined
     - Only the nearby chunk changes
     - More work to compute boundaries

**Deduplication**: if another user uploads content whose fingerprints are
already stored, nothing is uploaded; their file just points at the
existing chunks, with a reference count.

Tab 3: The Sync Flow
--------------------

1. The laptop saves a new version and its agent finds the changed chunks.
2. The changed chunks go to the block store.
3. The metadata service commits the new version.
4. A notification tells the other devices "something changed".
5. The phone asks what changed since its last version and downloads only
   the missing chunks.

The notification carries no data, so it is cheap and loss-tolerant: a
device that misses it still catches up when it next checks or reconnects.

Tab 4: Conflicts
----------------

Each commit says which version it was based on. If the server has already
moved on, the commit is a **conflict**.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 24 38 38

   * - Strategy
     - Result
     - Cost
   * - Last writer wins
     - Latest commit overwrites
     - An edit is silently lost
   * - Keep both
     - A separate "conflicted copy" file is saved
     - A person must merge them

For files people care about, keeping both is the safer default.

Tab 5: Architecture
-------------------

Click each box: client agent, API gateway, metadata service and database,
block service with its chunk index, object storage, notification
service, garbage collector and sharing. Metadata (small, consistent) and
chunk data (huge, cheap) are stored separately on purpose.

Tab 6: Interview Drill
----------------------

Twelve flashcards, same as in the other cases.

What This Case Simplifies
---------------------------

* File sync: file sizes, chunk size (4 MB), the 12-chunk file and the
  fingerprints (single letters) are simplified. Real systems use proper
  hashes and rolling-hash chunking.
* The conflict demo uses one short text; real files are often binary and
  cannot be merged automatically.

Remember
------------

* **File sync:** chunk the file, fingerprint the chunks, send only what
  the server lacks.
* **File sync:** content-defined chunking survives inserts; fixed-size
  does not.
* **File sync:** notify with "something changed", then let devices pull.
* **File sync:** detect conflicts with a base version; prefer keeping
  both copies over silently overwriting.

Where Next
------------

:doc:`system_design` for the method and the toolkit. Previous: :doc:`system_design_rate_limiter`.
