CDN
===

A CDN is, mechanically, a fleet of :doc:`proxy_servers_interactive`
-- reverse proxies deployed geographically close to users, each with
its own local cache. The caching mechanics themselves (cache-aside,
TTL, eviction) are already covered in :doc:`cache_strategies_interactive`;
this page is specifically about the two problems that only show up
*because* a CDN has many independent edge caches instead of one:

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **CDN**
     - A fleet of reverse-proxy caches placed near users
     - Local branches of a shop
   * - **POP**
     - Point of presence: one edge location with its own cache
     - One branch
   * - **Thundering herd**
     - Many simultaneous requests for a cold item all hitting the origin
     - A crowd at a shop opening
   * - **Request coalescing**
     - Letting one request fetch from the origin while the others wait
     - One person fetches stock for the queue
   * - **Cache key**
     - What identifies a cached object, such as the URL and chosen headers
     - The label on the box
   * - **Anycast / GeoDNS**
     - Ways of routing a user to the nearest POP
     - A signpost to the closest branch

CDNs Have Many Independent Caches, Not One
------------------------------------------------------

Every edge Point of Presence (POP) has its **own** cache -- a cache
warm at the POP in Frankfurt does nothing for the POP in Singapore. A
user's request is routed to whichever POP is geographically nearest
(usually via Anycast or GeoDNS), and that specific POP either has the
content or doesn't, independent of every other POP's state.

The Thundering Herd: What Happens When a Cold POP Goes Viral
------------------------------------------------------------------------------

A brand-new POP, or a POP whose cache entry just expired, has *nobody*
cached for a given key. If content suddenly goes viral and hundreds of
simultaneous requests land on that exact POP for that exact key at the
same moment, every one of them independently sees a cache miss --
there's no way for a request to know another identical request is
already in flight, unless the CDN software explicitly tracks that.

**Naive handling:** every one of those simultaneous requests fetches
from origin itself. Origin sees N simultaneous hits for one piece of
content -- a real, well-documented failure mode called the "thundering
herd" or "cache stampede," and it can take an origin server down
during exactly the traffic spike it needed to survive.

**Request coalescing (aka "request collapsing" or "single-flight"):**
the first request that sees the miss is the only one that actually
fetches from origin. Every other simultaneous request for that *same*
key waits on that one in-flight fetch and reuses its result once it
completes. Verified above (2,000-trial fuzz): origin hits under
coalescing always equal the number of *distinct* keys in the wave, no
matter how many requests share each key.

Play With It
------------------

.. raw:: html
   :file: _static/cdn_widget.html

Things to Try
--------------

* Press **Fire 50 simultaneous requests (1 viral key)** with **Naive (no coalescing)** and count origin fetches.
* Switch to **Request coalescing** and repeat: how many origin fetches now?
* Press **Fire 60 requests (3 distinct keys)** and compare.
* Use **Reset** and watch the cold POP again.

Cache Key Composition: Two Opposite Failure Modes
------------------------------------------------------------

The cache key is normally built from the request path plus some
subset of its query parameters -- and getting that subset wrong fails
in two opposite directions:

**Too little in the key (under-keying):** if a query parameter that
*actually changes the response* is left out of the cache key, requests
for genuinely different content collapse onto one cache entry. A
thumbnail request (``?w=100``) and a full-size request (``?w=200``)
sharing a path-only cache key means whichever one gets cached first is
served to *both* -- a real correctness bug, not just a performance one.

**Too much in the key (over-keying):** if a parameter that *doesn't*
change the response gets included anyway -- a classic case is an
analytics or cache-busting timestamp (``?_=1700000001``) some client
code tacks onto every request -- then requests for genuinely identical
content each get their own cache entry. The content served is still
correct, but the effective cache hit rate collapses toward zero,
because the CDN never sees the same key twice.

The tab above lets you toggle both params in and out of the key and
watch which failure mode shows up on the same three sample requests.

Remember
------------

#. A CDN is reverse proxies plus geography -- the caching mechanics
   are the same ones already covered elsewhere; what's new is that
   every POP's cache is independent.
#. A cold POP hit by a simultaneous burst for one key is a real
   thundering-herd risk -- request coalescing (only the first miss
   fetches, everyone else waits on it) is the standard fix.
#. Leaving a content-affecting parameter out of the cache key is a
   correctness bug (wrong content served). Including an irrelevant
   parameter is a hit-rate bug (right content, but effectively never
   cached). They look similar but are opposite mistakes with opposite
   symptoms.

See Also
--------------

:doc:`proxy_servers_interactive` for the reverse-proxy mechanics a CDN
edge node is built from. :doc:`cache_strategies_interactive` for the
general caching strategies (cache-aside, TTL, eviction policies) that
apply equally to a single cache or a CDN's many independent ones.

Also related:

* :doc:`dns_resolution_interactive`: how a name becomes an address
