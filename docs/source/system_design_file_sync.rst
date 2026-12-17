System Design Case 6: File Sync
===============================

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
