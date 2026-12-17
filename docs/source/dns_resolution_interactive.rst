DNS Resolution
==============

Typing a hostname into a browser triggers one query from your
machine's point of view -- and a *walk* from the resolver's. A
recursive resolver doesn't know where ``example.com`` lives any more
than you do; it finds out the same way you'd find a person's desk in
an unfamiliar office building: ask the front desk (root) who handles
this floor (the TLD), ask that floor's desk who owns this specific
office (the authoritative server), then finally ask that office for
the answer. The walk is expensive. The reason DNS feels instant is
that almost every layer of it gets cached, and each layer expires on
its *own* clock.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Recursive resolver**
     - The server that does the lookup walk on your behalf and caches answers
     - A receptionist who finds the desk for you and remembers it
   * - **Root server**
     - The first stop, which knows who runs each top-level domain such as .com
     - The front desk of the whole building
   * - **TLD**
     - Top-level domain: the last part of a name, such as .com or .org
     - The floor of the building
   * - **Authoritative server**
     - The server that holds the real records for a domain
     - The office that actually owns the desk
   * - **TTL**
     - Time to live: how long a cached answer may be used before asking again
     - The expiry date on a note
   * - **CNAME**
     - A record saying one name is an alias for another
     - A nickname that points to the real name

Play With It
------------------

Resolve ``example.com`` cold and watch all three hops happen. Then
resolve ``other-example.com`` -- a *different* domain, but still under
``.com`` -- and watch the root hop get skipped while the TLD and
authoritative hops still fire: the resolver already knows who runs
``.com``, it just doesn't know who runs this particular domain yet.
Resolve ``www.example.com`` next and compare: since that name is in
the *same* zone as the first query, even the TLD hop is now cached,
and only the authoritative hop happens. Advance the virtual clock past
a 300-second answer TTL (but nowhere near the 2-day referral TTLs) and
re-resolve: exactly one hop happens, not three.

.. raw:: html
   :file: _static/dns_resolution_widget.html

Things to Try
--------------

* Press **Resolve** on example.com and count the hops (root, TLD, authoritative).
* Resolve a different .com name next: which hop is now skipped, and why?
* Resolve www.example.com and compare: which hops are cached now?
* Press **+5m** to pass a 300-second TTL, then resolve again: exactly one hop should happen. Then try **+2d** and see all the long-lived referrals expire.

Why Caching Has Layers
------------------------------

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 25 35 40

   * - Cached record
     - Learned from
     - Typical lifetime
   * - ``.com`` / ``.org`` NS referral
     - The root servers
     - Very long (real root zone data changes on the order of years)
   * - ``example.com`` NS referral
     - The TLD servers
     - Long -- domains rarely change nameservers
   * - The actual ``A`` record
     - The authoritative server
     - Short -- the zone owner sets this, often minutes, precisely
       *because* they may want to repoint it quickly

Those three lifetimes being wildly different is the whole reason a
resolver's first-ever query for a brand-new TLD is slow, its second
query for a *different* domain under a TLD it already knows is
faster, and every subsequent query for a name it's already resolved
is close to free -- right up until that specific answer's short TTL
runs out, at which point only *that* layer gets redone.

The CNAME Case: Following, Not Stopping
------------------------------------------------

``www.example.com`` and ``blog.example.com`` in the widget aren't ``A``
records at all -- they're ``CNAME`` records pointing at
``example.com``. A resolver that returns a cached ``CNAME`` value
as-is, without continuing the resolution to whatever it points at, is
returning an alias instead of an address. The widget's resolver
follows the chain through on every lookup, cached or not, which is
also the reason a warm ``CNAME`` lookup still shows the final IP
address rather than the word "CNAME."

Remember
------------

#. The resolver walks root, then TLD, then authoritative, and caches each answer.
#. A TTL says how long an answer may be reused before asking again, so caching works in layers.
#. A CNAME is followed, not stopped at: the resolver keeps going to the real name.

See Also
-------------

:doc:`tls_cert_chain_interactive` is the next thing that happens
after this page resolves a name: the browser connects to that IP and
verifies *who's actually there* before trusting anything it sends
back.

Also related:

* :doc:`cdn_interactive`: how a CDN steers you to a nearby copy
