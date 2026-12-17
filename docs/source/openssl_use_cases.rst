OpenSSL: Use Cases and Commands
===============================

Part of the :doc:`openssl_guide` guide: common tasks (keys, certificates, hashing, encryption) and the commands that do them.

Common OpenSSL Use Cases
------------------------------

Secure Web Browsing (HTTPS)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

What happens when you visit ``https://google.com``:

.. uml::

   !theme plain
   participant Browser
   participant Google
   participant "Certificate\nAuthority" as CA

   Browser -> Google: "Hi! Let's talk securely"
   Google -> Browser: "Here's my certificate"
   Browser -> CA: "Is this certificate legit?"
   CA -> Browser: "Yes, I verified Google"
   Browser -> Google: "Let's create a secret key"
   note over Browser,Google: Now all data is encrypted!
   Browser -> Google: Encrypted search query
   Google -> Browser: Encrypted search results

Security provided:

* Confidentiality -- your ISP can't see what you search
* Authentication -- you're talking to the real Google
* Integrity -- data can't be modified in transit

Secure Email (S/MIME)
~~~~~~~~~~~~~~~~~~~~~~~~~~

Problem: regular email is like sending postcards!

Solution: use OpenSSL to encrypt emails.

.. code-block:: text

   Alice's email: "Meet at 3pm"
            ↓
   Encrypt with Bob's public key
            ↓
   Gibberish: &*#@!%$^
            ↓
   Send to Bob
            ↓
   Bob decrypts with his private key
            ↓
   "Meet at 3pm"

Security provided:

* Confidentiality -- only Bob can read it
* Authentication -- Bob knows it's really from Alice

SSH (Secure Remote Login)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Problem: Telnet sends passwords in plain text!

Solution: SSH uses the same kind of asymmetric + symmetric encryption
that OpenSSL implements. (See :doc:`ssh_secure_shell` for the full
handshake.)

.. code-block:: text

   Your computer  ←──[Encrypted tunnel]──→  Remote server
                    Everything encrypted:
                    - Your password
                    - All commands
                    - All output

Security provided:

* Confidentiality -- nobody can spy on your session
* Authentication -- the server proves it's the right one

Code Signing (Software Trust)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Problem: how do you know downloaded software is safe?

Solution: developers sign their code with OpenSSL.

.. code-block:: text

   Developer writes app
         ↓
   Signs it with private key
         ↓
   You download app
         ↓
   Your OS checks signature with dev's public key
         ↓
   Signature valid   = Safe to install
   Signature invalid = WARNING! Don't install!

Security provided:

* Authentication -- really from the developer
* Integrity -- hasn't been modified
* Non-repudiation -- developer can't deny releasing it

VPN Connections
~~~~~~~~~~~~~~~~~~~~

What it does: creates an encrypted tunnel through the internet.

.. code-block:: text

   Your device ──[Plain Internet]──> VPN Server ──> Destination
       ↓                                 ↑
       └────[Encrypted Tunnel]───────────┘

   ISP sees: "He's connected to VPN server"
   ISP can't see: What websites you visit, what you do

Security provided:

* Confidentiality -- ISP/hackers can't see your traffic
* Privacy -- hides your real location

IoT Device Security
~~~~~~~~~~~~~~~~~~~~~~~~

Example: your smart doorbell talking to the cloud.

.. code-block:: text

   Doorbell ←──[Encrypted]──→ Cloud Server

   - Motion detected (encrypted)
   - Video stream (encrypted)
   - Commands from app (encrypted)

Why it matters: without encryption, hackers could watch your camera
feed!

Security provided:

* Confidentiality -- private video stays private
* Authentication -- only your app can control the doorbell

Practical OpenSSL Commands
--------------------------------

Generate Keys
~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Generate private key (keep this SECRET!)
   openssl genrsa -out private.key 2048

   # Generate public key from private key
   openssl rsa -in private.key -pubout -out public.key

Encrypt and Decrypt Files
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Encrypt a file
   openssl enc -aes-256-cbc -salt -pbkdf2 -in secret.txt -out secret.txt.enc

   # Decrypt a file
   openssl enc -aes-256-cbc -d -pbkdf2 -in secret.txt.enc -out secret.txt

``-pbkdf2`` tells OpenSSL to derive the encryption key from your
password using PBKDF2 rather than its older, weaker default -- modern
OpenSSL prints a deprecation warning if you leave it out. Both the
encrypt and decrypt commands need it, since they have to agree on how
the key was derived.

**Analogy:** like putting your file in a locked box (``-in``), then
unlocking it later (``-d`` for decrypt).

Create Certificates (Self-Signed)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Create a certificate (like making your own ID card)
   openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem -days 365 -nodes

   # This creates:
   # - key.pem  = Your private key (keep secret!)
   # - cert.pem = Your certificate (share this)

``-nodes`` ("no DES") skips encrypting the private key with a
passphrase. For a dev server that needs to start up unattended,
that's what you want -- without it, ``openssl`` prompts you for a
passphrase and bakes it into ``key.pem``, so your server would need
that passphrase typed in by hand every time it starts. OpenSSL 3.0
deprecated the name (though it still works with no warning as of
3.0.13) in favor of the clearer ``-noenc``, which does exactly the
same thing -- newer scripts should prefer ``-noenc``.

Use case: testing HTTPS on your development server.

Check Certificate Details
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # View certificate information
   openssl x509 -in cert.pem -text -noout

   # Check website certificate
   openssl s_client -connect google.com:443

Create File Hash (Fingerprint)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Create SHA-256 hash of a file
   openssl dgst -sha256 file.txt

   # Output: SHA256(file.txt)= a591a6d40bf420404a011733cfb7b190...

Use case: verify your Ubuntu download wasn't corrupted.

Test SSL/TLS Connection
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: bash

   # Test if website supports secure connection
   openssl s_client -connect example.com:443

   # Check which SSL/TLS versions are supported
   openssl s_client -connect example.com:443 -tls1_2
