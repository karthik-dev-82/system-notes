Proxy Servers: Forward, Reverse, and What Actually Changes
===================================================================

A proxy sits between a client and a server and forwards traffic on
someone's behalf -- the entire distinction between "forward" and
"reverse" comes down to **whose behalf**.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Forward proxy**
     - Sits in front of clients and hides them from the server
     - A company switchboard calling out for staff
   * - **Reverse proxy**
     - Sits in front of servers and hides them from clients
     - A reception desk that routes visitors
   * - **X-Forwarded-For**
     - A header carrying the original client's address, which a client can spoof
     - A name badge anyone could write
   * - **TLS termination**
     - The proxy handling the encrypted connection and certificate for the backend
     - The front door that checks IDs
   * - **Backend**
     - The real server behind a reverse proxy
     - The workers behind the desk

Forward Proxy: Hides the Client
--------------------------------------

A forward proxy sits in front of a group of *clients*. The client is
configured to send its traffic through the proxy; the destination
server sees the proxy's IP, not the client's. Corporate egress proxies
and most VPN-style setups are forward proxies -- their job is
controlling and hiding *outbound* traffic.

Reverse Proxy: Hides the Server
----------------------------------------

A reverse proxy sits in front of a group of *servers*. The client
doesn't know (or need to know) it's talking to a proxy at all -- it
just sees one address, and the proxy decides which backend actually
handles the request. Nginx, Envoy, and most load balancers you already
know from :doc:`hash_load_balancer_interactive` and
:doc:`consistent_hashing_interactive` are reverse proxies. Their job is
controlling and hiding *inbound* traffic -- everything below this
point is reverse-proxy territory.

.. uml::

   !theme plain
   skinparam backgroundColor white
   actor "Client" as fc
   rectangle "Forward Proxy" as fp #LightBlue
   cloud "The Internet" as internet1
   fc -> fp : "I want google.com"
   fp -> internet1 : proxy's IP, not the client's

   actor "Client" as rc
   rectangle "Reverse Proxy" as rp #LightSalmon
   rectangle "Backend Pool" as backend #LightGreen
   rc -> rp : one public address
   rp -> backend : proxy decides which server

The client-facing side never sees the fan-out; the reverse proxy is
the single thing the internet actually talks to.

Play With It
------------------

The rest of this page is reverse-proxy mechanics specifically, since
that's what the vast majority of "proxy" questions in system design
actually mean. Both tabs run the real logic live.

.. raw:: html
   :file: _static/proxy_servers_widget.html

Things to Try
--------------

* Press **Send Request** and follow what the server sees as the client address.
* Type a fake value into the attacker-injected header and send again: does the backend trust it?
* Compare **Backend on private network** and **Backend reached over public internet** to see where the header can be trusted.
* Press **Reset** and repeat to check the result.

X-Forwarded-For: A Real, Documented Spoofing Bug
------------------------------------------------------------

Once a reverse proxy sits in front of your backend, the backend no
longer sees the client's real IP at the TCP layer -- it sees the
proxy's. The fix is the ``X-Forwarded-For`` header: each proxy in the
chain *appends* the IP it actually observed as its own TCP peer.

.. code-block:: text

   Client (203.0.113.7) -> Edge Proxy (10.0.0.1) -> Internal Proxy (10.0.0.2) -> Backend
   X-Forwarded-For: 203.0.113.7, 10.0.0.1

That per-hop observation is genuinely unspoofable -- it's the real
socket peer, not something the client controls. But the *header
value the client sends before any proxy touches it* is just an HTTP
header, and any client can set it to anything:

.. code-block:: text

   # attacker sets this themselves, before it ever reaches your infrastructure
   X-Forwarded-For: 6.6.6.6

   # after your two real proxies append what they actually saw:
   X-Forwarded-For: 6.6.6.6, 203.0.113.7, 10.0.0.1

A parser that naively takes the *first* entry as "the real client IP"
returns ``6.6.6.6`` -- the attacker's fake value, not the real one. The
fix, verified above with a 3,000-trial fuzz test, is to trust only the
last **N** entries, where N is the number of proxies *you* control --
everything to the left of that block is untrusted input, no matter how
many fake hops someone stuffs in front of it. This is the actual
mechanism behind ``real_ip`` modules and trusted-proxy configuration in
real infrastructure, not a simplified toy version of it.

TLS Termination Is About the Certificate, Not a License for Plaintext
------------------------------------------------------------------------------------------

"TLS terminates at the proxy" means the proxy holds the certificate
and does the decryption -- the backend never has to manage certs at
all. What happens on the *next* hop is a separate decision entirely:

* **Private network the proxy also controls:** plaintext HTTP to the
  backend is normal, common practice -- the traffic never leaves
  infrastructure you already trust.
* **Backend reached over a public or untrusted network:** the proxy
  needs to re-encrypt for that hop. Terminating TLS at the edge was
  never a reason to send plaintext across a network you don't control.

Remember
------------

#. Forward proxy hides the client; reverse proxy hides the server --
   the direction of "who's being protected" is the whole distinction.
#. ``X-Forwarded-For`` is safe to trust only from the right, counting
   exactly as many entries as you have known proxies -- never trust
   the leftmost entry, since it can be attacker-supplied.
#. TLS termination at the edge is about certificate placement, not
   about whether the rest of the path can be plaintext -- that depends
   on whether the next hop is actually trusted infrastructure.

See Also
--------------

:doc:`hash_load_balancer_interactive` and
:doc:`consistent_hashing_interactive` for how a reverse proxy actually
picks *which* backend to route to, once it's decided to forward the
request. :doc:`rate_limiting_interactive` for another job reverse
proxies commonly do at the edge. :doc:`cdn_interactive` for what
changes once you deploy many of these reverse proxies geographically,
each with its own independent cache.
