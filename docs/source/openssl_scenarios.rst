OpenSSL: Scenarios and Limits
=============================

Part of the :doc:`openssl_guide` guide: real-world security scenarios, and what OpenSSL does not do.

Real-World Security Scenarios
-----------------------------------

Scenario 1: Online Shopping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   You → [HTTPS/OpenSSL] → Amazon

   What's protected:
   - Your credit card number (encrypted)
   - Your password (encrypted)
   - Your address (encrypted)
   - Amazon's identity (certificate)

   What happens without it:
   - Hacker at coffee shop steals your card info
   - Fake "Amazon" site tricks you

Scenario 2: Company VPN
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   Home Computer → [OpenSSL VPN] → Company Network

   What's protected:
   - All your work files (encrypted tunnel)
   - Emails and documents (confidential)
   - Can't be spied on by ISP

   What happens without it:
   - ISP sees everything you access
   - Public WiFi could intercept data

Scenario 3: Software Update
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. code-block:: text

   Developer signs update with private key
            ↓
   You download update
            ↓
   Your system verifies with public key
            ↓
   Signature matches = Install safely
   Signature fails    = MALWARE ALERT!

   What's protected:
   - You know it's really from the developer
   - File hasn't been infected with a virus
   - No man-in-the-middle attack

OpenSSL Limitations -- What It Doesn't Do
------------------------------------------------

Doesn't protect against:

1. **Weak passwords** -- still need good passwords!
2. **Phishing** -- can't stop you from entering your password on a
   fake site
3. **Malware on your computer** -- if your PC is infected, encryption
   won't help
4. **Physical access** -- someone with your device can still cause
   harm
5. **Human error** -- sharing private keys or falling for scams

**Remember:** OpenSSL is a tool. Like a lock on your door, it only
works if you use it correctly!
