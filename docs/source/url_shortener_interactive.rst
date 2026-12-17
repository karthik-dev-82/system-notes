Designing a URL Shortener: A System Design Case Study
=============================================================

This page is a synthesis, not a new mechanism -- it walks through the
classic "design a URL shortener" interview question end to end, and at
every real design decision it points at (or drops in) the actual
interactive demo already built elsewhere on this site for that piece.
Nothing here contradicts those pages; this is the connective tissue
between them.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Short code**
     - The short identifier in the short URL, such as aB3xQ1
     - A coat-check ticket
   * - **Counter-based**
     - Generating codes from an incrementing counter
     - Taking the next ticket number
   * - **Hash-based**
     - Generating codes by hashing the URL
     - A stamp made from the URL
   * - **Collision**
     - Two different URLs getting the same code
     - Two coats with the same ticket
   * - **Read:write ratio**
     - How many redirects happen per new short link (100:1 assumed here)
     - Many readers per book
   * - **Sharding / caching**
     - Splitting storage across machines, and keeping hot items in fast memory
     - More cabinets, and a desk copy of the popular files

The Problem
-----------------

**Functional requirements:** given a long URL, return a short one
(``https://short.ly/aB3xQ1``); given a short URL, redirect to the
original long URL. Optionally let a user pick a custom alias instead
of an auto-generated code.

**Non-functional requirements, and why they shape everything below:**

* **Reads vastly outnumber writes.** Most short links get clicked many
  times after being created once. A commonly used interview assumption
  is a **100:1 read:write ratio** -- used throughout this page's
  numbers below -- which is precisely why caching (not sharding, not
  consensus) is the single highest-leverage piece of this system.
* **A redirect has to be fast.** Nobody tolerates a slow bounce through
  a shortener on the way to the page they actually wanted.
* **Short codes must never collide.** Two different long URLs must
  never resolve from the same short code -- see :doc:`bloom_filter_interactive`-
  adjacent territory: this is the same "avoid a false positive" shape
  of problem as a bloom filter, but with a *correctness* consequence
  instead of a false-positive-rate tradeoff, so it can't be
  probabilistic.

**A worked capacity estimate** (assumptions stated explicitly, numbers
computed from them, not eyeballed):

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Assumption
     - Value
   * - New short URLs created per month
     - 100,000,000
   * - Average write throughput
     - 100,000,000 / (30 x 86,400 s) ≈ **38.6 writes/sec**
   * - Read:write ratio
     - 100:1
   * - Average read throughput
     - 38.6 x 100 ≈ **3,858 reads/sec**
   * - Records after 5 years
     - 100M/month x 12 x 5 = **6.0 billion**
   * - Storage at ~500 bytes/record
     - 6.0B x 500 B ≈ **3.0 TB**

That 6-billion-record figure is what the short-code length actually
has to be sized against -- not guessed, checked: base62 with *n*
characters has :math:`62^n` possible codes.

.. list-table::
   :header-rows: 1
   :widths: 20 40 40

   * - Code length
     - Possible codes (:math:`62^n`)
     - Enough for 6 billion records?
   * - 4
     - 14,776,336
     - No -- 400x too few
   * - 5
     - 916,132,832
     - No -- ~6.5x too few
   * - 6
     - 56,800,235,584
     - Yes, ~9.5x headroom
   * - 7
     - 3,521,614,606,208
     - Yes, ~587x headroom -- the conventional choice

Real shorteners land on 6-7 characters for exactly this reason. The
widget below defaults its hash-based code length to **2** characters
instead of 7 -- deliberately undersized, purely so a collision is
something you can actually trigger and watch resolve in a few clicks,
not something you'd wait an astronomical number of tries to see at a
realistic 62\ :sup:`7` code space.

Short-Code Generation
-----------------------------

There are two structurally different ways to turn "the Nth URL we've
ever shortened" into a short code, and they trade off differently:

* **Counter-based**: keep one monotonically increasing counter, base62-encode
  it. Every code is unique *by construction* -- there is no collision
  case to handle at all. The cost moves elsewhere: a single shared
  counter is a coordination point, so a real implementation needs
  either one centralized ID service or a **block allocation** scheme
  (each application server reserves, say, IDs 40,000-40,999 from a
  central store up front and hands them out locally without a
  round-trip per request).
* **Hash-based**: derive the code directly from the long URL itself
  (a real hash function, truncated to the target code length). This
  needs *no* shared coordination state at all -- any server can compute
  a code independently -- but it genuinely can collide, and the system
  has to detect and resolve that itself: check whether the candidate
  code is already taken by a *different* URL, and if so, salt the
  input and rehash.

Play With It -- both strategies below are the real algorithm running in
your browser: genuine base62 encoding, and genuine FNV-1a hashing (the
same hash family already used in :doc:`bloom_filter_interactive`), not
a simulated stand-in.

.. raw:: html
   :file: _static/url_shortener_widget.html

Storage, and Why Sharding Fits This Problem Cleanly
----------------------------------------------------------------------

The core table is about as simple as schemas get: ``short_code`` (the
primary lookup key), ``long_url``, ``created_at``, optionally
``user_id`` and an expiry. At 6 billion rows and 3 TB, it's well past
what one machine should hold, and the lookup is always **by
``short_code``** -- there's no query pattern that ever needs "find
every URL created in March" as a range scan across the whole dataset.
That combination -- one dominant key, no meaningful range queries on
it -- is exactly the profile :doc:`database_sharding_interactive`
identifies as favoring **hash-based sharding**: scatter by
``hash(short_code) % numShards`` and every server ends up with a
roughly even write load, with no hot-shard risk from monotonically
increasing keys the way a naive range-sharded-by-creation-order scheme
would have.

.. raw:: html
   :file: _static/sharding_widget.html

Caching: the Highest-Leverage Piece of This Design
----------------------------------------------------------------

Go back to the 100:1 read:write ratio. At ~3,858 reads/sec against
~38.6 writes/sec, the redirect path is what actually determines
whether this system feels fast, and it's also the most cacheable
workload imaginable: a given short code's target URL essentially never
changes after creation. This is squarely a **cache-aside, read-through**
shape, with an **LRU** eviction policy (recently-clicked links are
disproportionately likely to be clicked again -- a viral link gets
hammered for days, then goes cold) -- both strategies, and the other
three (FIFO/LFU/TTL) they're worth contrasting against, are covered
directly in :doc:`cache_strategies_interactive`:

.. raw:: html
   :file: _static/cache_strategies_widget.html

Rate Limiting: Protecting the Write Path From Abuse
----------------------------------------------------------------

The write path has a very different threat model from the read path:
nobody abuses a redirect, but a "create short URL" endpoint is a
tempting target for spam -- someone scripting thousands of shortened
links per second to abuse the redirect as an open forwarding service,
or just to exhaust the ID/hash space. Rate limiting the shorten
endpoint per API key or per IP is the standard mitigation, and which
algorithm you pick changes the failure mode at the edges (bursty
traffic, exact-boundary requests) -- all five compared directly, fired
at an identical burst, in :doc:`rate_limiting_interactive`:

.. raw:: html
   :file: _static/rate_limit_widget.html

Scaling Beyond One Region
--------------------------------

Everything above still assumes one data center. Two real-world
questions show up the moment there's more than one:

* **If the store is replicated across regions and a network partition
  happens, do writes keep working (availability) or stay perfectly
  consistent (consistency)?** You cannot have both during the
  partition -- this is exactly :doc:`cap_theorem_interactive`'s subject,
  and for a URL shortener the practical answer usually leans **AP**: a
  short code resolving to a URL that's a few seconds stale after a
  rare failover is a non-event, while refusing every redirect during a
  partition is a real, visible outage.
* **If the ID-generation service itself needs a single leader (e.g.
  the counter-based strategy's centralized counter, or the block
  allocator handing out ID ranges), how does the system agree on who
  that leader is, and survive that leader dying?** That's a real
  leader-election problem, not a detail -- see
  :doc:`raft_consensus_interactive` for the actual mechanism (randomized
  election timeouts, terms, majority votes) that a real ID-allocation
  service or metadata store would lean on.

Putting It All Together
------------------------------

**Write path** (shorten a URL):

.. uml::

   !theme plain
   skinparam backgroundColor white
   participant Client #LightGray
   participant "API Server" as API #LightBlue
   participant "Rate Limiter" as RL #LightSalmon
   participant "ID / Hash\nGenerator" as GEN #LightYellow
   participant "Sharded Store\n(by short_code)" as DB #LightGreen
   participant Cache #Plum

   Client -> API: POST /shorten {long_url}
   API -> RL: check quota
   RL --> API: allowed
   API -> GEN: generate short_code
   GEN --> API: short_code (base62, collision-checked)
   API -> DB: INSERT (short_code -> long_url)
   API -> Cache: populate short_code -> long_url
   API --> Client: 201 { short_url }

**Read path** (resolve a short URL):

.. uml::

   !theme plain
   skinparam backgroundColor white
   participant Client #LightGray
   participant "API Server" as API #LightBlue
   participant Cache #Plum
   participant "Sharded Store\n(by short_code)" as DB #LightGreen

   Client -> API: GET /{short_code}
   API -> Cache: get(short_code)
   alt cache hit (the common case, ~100x more likely than a write)
     Cache --> API: long_url
   else cache miss
     API -> DB: SELECT long_url WHERE short_code = ?
     DB --> API: long_url
     API -> Cache: populate short_code -> long_url
   end
   API --> Client: 301/302 Location: long_url

Every box in those two diagrams is a page (or widget) that already
exists on this site -- this page's only real job was choosing which
of them a URL shortener actually needs, in what order, and why.

Remember
------------

#. Estimate the read:write ratio first: redirects far outnumber new links, so reads dominate the design.
#. Codes can come from a counter or from hashing the URL, and hashing needs collision handling.
#. Cache the hot codes and shard the storage by code.

See Also
--------------

* :doc:`bloom_filter_interactive` -- a related but structurally
  different "does X exist" question: a bloom filter tolerates false
  positives for speed/space, short-code uniqueness cannot.
* :doc:`consistent_hashing_interactive` -- a different, more dynamic
  answer to "which server owns this key" than the sharding widget's
  fixed hash-mod-N, worth contrasting once you're adding/removing
  shards routinely rather than provisioning them up front.
* :doc:`hash_load_balancer_interactive` -- the same "same key, same
  destination" idea as sharding, one layer up the stack, applied to
  routing client connections to backend servers instead of rows to
  shards.

Also related:

* :doc:`system_design`: the method
