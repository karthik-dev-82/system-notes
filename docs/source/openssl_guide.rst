Complete Guide to OpenSSL
==============================

The Big Picture
---------------------

OpenSSL is like a Swiss Army knife for security. It's a toolkit that
helps you:

* Lock your messages so only the right person can read them
  (encryption)
* Prove you are who you say you are (certificates)
* Make sure messages haven't been tampered with (hashing)

**Analogy:** think of OpenSSL as a magical locksmith shop that can
create special locks, keys, and seals for your digital world.

What is OpenSSL?
------------------------

OpenSSL is a software library and command-line tool that implements:

* **SSL/TLS protocols** -- secure communication over networks
* **Cryptography functions** -- encryption, decryption, hashing
* **Certificate management** -- creating and managing digital IDs

**Key point:** it's free and open-source. Used by millions of
websites, apps, and systems worldwide!

Core Concepts -- The Building Blocks
------------------------------------------

Encryption (Locking Your Messages)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What it does:** scrambles data so only authorized people can read
it.

**Analogy:**

* Regular message = postcard (anyone can read it)
* Encrypted message = locked box with a special key

There are two types.

**Symmetric encryption (one key):**

* Same key locks *and* unlocks
* Fast -- great for large files
* Problem: how do you safely share the key?

.. code-block:: text

   ┌─────────────────────────────────────────┐
   │  Alice                         Bob      │
   │    │                            │       │
   │    │  "Secret Key: ABC123"      │       │
   │    │ ──────────────────────────>│       │
   │    │                            │       │
   │    │  Encrypted: &*#@!%         │       │
   │    │ ──────────────────────────>│       │
   │    │                            │       │
   │    │     Uses ABC123 to decrypt │       │
   │    │     "Hello Bob!"           │       │
   └─────────────────────────────────────────┘

   (This is the problem in a picture: if Alice can send the key to
   Bob this easily, so can anyone eavesdropping on the channel.)

Examples: AES (current standard), DES and 3DES (older -- DES is
considered broken today, and 3DES has been deprecated since 2017).

**Asymmetric encryption (two keys):**

* Public key = locks (everyone can have it)
* Private key = unlocks (only you have it)
* Slower -- but solves the key-sharing problem!

.. code-block:: text

   ┌──────────────────────────────────────────┐
   │  Bob shares his PUBLIC key with world   │
   │                                          │
   │  Alice uses Bob's PUBLIC key to lock:   │
   │  "Hello" → &*#@!%                        │
   │                                          │
   │  Only Bob's PRIVATE key can unlock it!  │
   │  &*#@!% → "Hello"                        │
   └──────────────────────────────────────────┘

**Analogy:**

* Public key = mailbox slot (anyone can drop mail in)
* Private key = mailbox key (only you can open it)

Examples: RSA, ECC (Elliptic Curve).

Hashing (Digital Fingerprints)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What it does:** creates a unique "fingerprint" of data. Change one
letter, completely different fingerprint!

**Key properties:**

* One-way -- can't reverse it back into the original data
* Same input always gives same output
* Tiny change = completely different hash

.. code-block:: text

   Input: "Hello World"
   Hash:  a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e

   Input: "Hello World!"  (added one !)
   Hash:  7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069

**Analogy:** like a fingerprint for files -- a unique identifier that
proves it hasn't been changed.

Uses:

* Verify file downloads (make sure it wasn't corrupted)
* Store passwords safely (don't store the actual password!)
* Check if data was tampered with

Examples: SHA-256, SHA-512, MD5 (old, not secure anymore).

Digital Certificates (Digital ID Cards)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**What it does:** proves a website or person is who they claim to be.

**Analogy:** like a passport or driver's license for websites!

Contains:

* Public key
* Owner's name (domain name for websites)
* Who verified it (Certificate Authority)
* Expiration date

.. code-block:: text

   ┌─────────────────────────────────────┐
   │      DIGITAL CERTIFICATE            │
   ├─────────────────────────────────────┤
   │ Owner: www.google.com               │
   │ Public Key: [long string]           │
   │ Verified by: Google Trust Services  │
   │ Valid: 2024-01-01 to 2025-01-01    │
   │ Signature: [CA's signature]         │
   └─────────────────────────────────────┘

How it works:

1. Website shows you its certificate
2. Your browser checks: "Is this signed by someone I trust?"
3. If yes -> shows padlock, connection is secure
4. If no -> shows a warning

What Security Does OpenSSL Provide?
-----------------------------------------

**1. Confidentiality (privacy)**

Protection: nobody can read your data except the intended recipient.

How: encryption scrambles the data.

Real-world: when you send credit card info to Amazon, it's encrypted
so hackers can't steal it.

**2. Integrity (no tampering)**

Protection: ensures data hasn't been changed during transmission.

How: hashing creates a fingerprint. If data changes, the fingerprint
changes too.

Real-world: download an Ubuntu ISO -- they give you a hash to verify
the file wasn't corrupted or infected.

**3. Authentication (proof of identity)**

Protection: proves you're talking to the real website, not a fake
one.

How: digital certificates verified by trusted authorities.

Real-world: when you visit your bank's website, the certificate
proves it's really your bank, not a phishing site.

**4. Non-repudiation (can't deny it)**

Protection: sender can't deny they sent the message.

How: digital signatures (like signing a document).

Real-world: digitally signing contracts or software updates.

When Should You Use OpenSSL?
----------------------------------

**Always use OpenSSL when:**

1. Transmitting sensitive data (passwords, credit cards, personal
   info)
2. Building web services (always use HTTPS!)
3. Storing passwords (hash them with salt)
4. Doing remote access (SSH, VPN)
5. Downloading important files (verify hashes)
6. Creating IoT devices (encrypt device communication)
7. Signing software (prove it's from you)

**Don't need OpenSSL for:**

1. Public information (like blog posts everyone can read)
2. Local-only files (if never leaving your computer)
3. Non-sensitive data (public datasets, open-source code)

**General rule:** if you'd be upset if someone saw or changed it,
use OpenSSL!

Key Takeaways
------------------

**OpenSSL = security Swiss Army knife**

* Encryption, certificates, hashing all in one tool

**Three types of protection:**

* Confidentiality (privacy) -- encryption
* Integrity (no tampering) -- hashing
* Authentication (proof of identity) -- certificates

**Symmetric vs. asymmetric:**

* Symmetric = one key (fast, but key-sharing problem)
* Asymmetric = two keys (slower, but solves key-sharing)

**Everyday uses:**

* HTTPS websites (secure browsing)
* SSH (remote login)
* VPNs (private tunnels)
* Email encryption
* Code signing
* IoT security

**Golden rule:**

* If data is sensitive -> encrypt it!
* If identity matters -> use certificates!
* If integrity matters -> hash it!

**OpenSSL is free and open-source:**

* Powers most of the secure internet
* Available on Linux, Windows, Mac
* Command-line tool + programming library

Quick Decision Tree
-------------------------

.. code-block:: text

   Is the data sensitive?
   ├─ YES → Use encryption
   │   ├─ Sending over network? → Use TLS/SSL (asymmetric + symmetric)
   │   ├─ Storing locally? → Use symmetric encryption (AES)
   │   └─ Sharing keys? → Use asymmetric (RSA/ECC)
   │
   ├─ Need to prove identity? → Use certificates
   │   ├─ Website? → Get SSL/TLS certificate from CA
   │   ├─ Email? → Use S/MIME certificate
   │   └─ Testing only? → Create self-signed certificate
   │
   └─ Need to verify integrity? → Use hashing
       ├─ Passwords? → Hash with salt (bcrypt/scrypt)
       ├─ File downloads? → Provide SHA-256 hash
       └─ Data not tampered? → Compare hashes

Remember the Analogy
--------------------------

Think of OpenSSL as a complete security toolbox:

* Encryption = locked boxes for your secrets
* Keys = special keys (public/private pairs)
* Certificates = digital passports proving identity
* Hashing = fingerprints for data
* TLS/SSL = secure tunnels through the internet

Just like you wouldn't send valuable items in a transparent bag,
don't send sensitive data without OpenSSL protection!

The Parts
------------

* :doc:`openssl_use_cases`: common tasks (keys, certificates, hashing, encryption) and the commands that do them.
* :doc:`openssl_scenarios`: real-world security scenarios, and what OpenSSL does not do.

.. toctree::
   :maxdepth: 1
   :hidden:

   openssl_use_cases
   openssl_scenarios

See Also
-------------

* :doc:`tls_cert_chain_interactive`: the chain of trust being checked
