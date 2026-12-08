OverlayFS: Play With It
=======================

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

:doc:`linux_fs_basics_interactive` establishes that the VFS lets many
different kinds of filesystem coexist under one directory tree.
OverlayFS is one of them, and its particular trick is combining
*several other directories* into a single view: one or more read-only
``lowerdir``s stacked underneath a single writable ``upperdir``, with
the result presented as one ``merged`` directory. This is exactly what
makes a Docker container's filesystem work -- see
:doc:`kernel_networking_docker_internals` for the full ``iptables`` and
namespace picture this fits into.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **lowerdir**
     - A read-only layer underneath
     - A printed sheet
   * - **upperdir**
     - The single writable layer on top, private to one container
     - A transparent sheet you draw on
   * - **merged**
     - The combined view you see
     - The stack seen from above
   * - **Copy-up**
     - Copying a whole lower-layer file to the upperdir before the first write
     - Photocopying a page before you annotate it
   * - **Whiteout**
     - A marker in the upperdir that hides a lower-layer file
     - A sticky note saying "ignore this page"

Play With It
------------------

Two shared, read-only lower layers (an "ubuntu base" and an "nginx
install"), and two containers that each get their own private,
writable upperdir on top of those exact same lower layers. Pick a
file, then Read, Write, or Delete it, and watch precisely which layer
does the work -- including a copy-up the first time you modify a file
that only exists in a lower layer.

.. raw:: html
   :file: _static/overlayfs_widget.html

Things to Try
--------------

* Pick **/etc/hosts** in Container A and press **Read**: which layer answers?
* Press **Write** and watch the copy-up happen only the first time.
* Press **Delete** on a lower-layer file and see the whiteout appear while the original stays.
* Switch to **Container B** and confirm it still sees the unmodified file.

The Three Operations, Precisely
--------------------------------------

* **Read** always checks the upperdir first, then the lower layers
  from most-recently-added to oldest. First match wins -- exactly like
  flipping through transparent sheets and seeing whatever mark is
  topmost.
* **Write** to a file already in the upperdir just overwrites it
  directly. Write to a file that's only in a lower layer, and the
  *entire file* gets copied into the upperdir first -- only then does
  the write actually happen, to that new upper copy. The lower layer
  itself is never touched.
* **Delete** can't really remove anything from a read-only lower
  layer, so instead a *whiteout* -- a special marker -- goes into the
  upperdir at that path. The merged view treats a whiteout as "this
  file doesn't exist," even though the original is still sitting
  untouched in the lower layer the whole time. Delete something that
  only ever existed in the upperdir, though, and there's nothing
  underneath to hide -- so that one's just a normal, real deletion.

Try switching to Container B after modifying a file in Container A --
Container B still sees the original, unmodified version, because the
two containers share the lower layers but never the upperdir. That
isolation, on top of that sharing, is the entire reason this design
lets hundreds of containers reuse one base image safely at once.

See :doc:`linux_fs_basics_interactive` for the inode/mounting
foundation this builds on, and
:doc:`kernel_networking_docker_internals` for the full OverlayFS
reference -- the exact ``mount`` output Docker produces, the whiteout
implementation detail (a character device with major/minor ``0/0``),
and why write-heavy workloads inside a container should use a volume
instead of writing straight into it.
