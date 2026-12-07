# Cryptography: Understand the Guarantees Before the Algorithms

Cryptography provides precise tools for protecting information and proving claims about messages, but a primitive is only one part of a secure system. This path moves from security goals and threat models through symmetric and public-key cryptography, signatures, key management, protocols, implementation practice, and post-quantum migration.

<div class="article-diagram">
  <img src="/images/diagrams/cryptographic-message-flow-reference.svg" alt="Animated flow of a message from sender through authenticated encryption and an untrusted channel to receiver verification, where valid messages are accepted and invalid ones rejected.">
</div>

## The learning sequence

Basic algebra, probability, and programming are helpful. The aim is to understand security properties and how to use established tools safely—not to invent a new cipher. Implementations and parameter recommendations change, so consult current standards and maintained libraries.

### How to use this as a video series

The episodes are self-contained: each restates the problem and essential vocabulary before adding one new idea. The sequence still matters because it builds from goals to primitives, then to key handling and protocols. A useful runtime is 8–15 minutes: open with a real design question, narrate one diagram, work one small example, name the limits, and close with a recap and a question that leads forward.

Do not present a primitive as a complete product feature. For every episode, separate the desired security property, the assumptions behind it, and the operational work required to preserve it.

### Episode 01 — [Security goals, threat models, and cryptographic guarantees](/articles/security-goals-threat-models-and-cryptographic-guarantees/)

**Opening:** “If I encrypt this file, what have I actually protected?” Introduce a private note stored on a laptop and distinguish confidentiality, integrity, authentication, and availability.

**Narration and visual:** Draw the note, the device, a stolen storage file, the key, and the application that decrypts it. Mark which risks encryption can reduce and which remain: key theft, deletion, a compromised unlocked device, and a malicious authorized user.

**Close:** A security claim is conditional on a threat model, key handling, and implementation. Ask viewers to name the attacker before choosing an algorithm. This prepares the vocabulary for hashes and authentication.

### Episode 02 — Randomness, hashes, and message authentication

**Opening:** “A hash can recognize a changed file, but can it tell you who changed it?” Define a hash as a fixed-size digest and contrast accidental-error detection with adversarial integrity.

**Narration and visual:** Animate a message flowing into a hash function and producing a digest; then show an attacker replacing both message and unkeyed digest. Add a shared secret to form a message authentication code, and separately show why passwords need a salted, deliberately expensive password-hashing function.

**Try it and close:** Compare two inputs with a standard library and inspect a library-provided HMAC example without inventing a construction. Recap: a digest is not encryption, HMAC requires a shared secret, and password storage has a different goal. Next ask how to protect message contents.

### Episode 03 — Symmetric encryption and authenticated encryption

**Opening:** “How can two parties protect data when they already share a secret?” Explain symmetric encryption, then show why confidentiality alone does not necessarily reveal tampering.

**Narration and visual:** Walk through plaintext plus associated metadata, a secret key, and a nonce entering an authenticated-encryption-with-associated-data (AEAD) API. Animate ciphertext and an authentication tag crossing an untrusted channel; flip one bit and show verification fail before plaintext is accepted.

**Try it and close:** Use a maintained library's high-level AEAD interface on synthetic data. Explain nonce uniqueness requirements and never reuse a nonce contrary to the construction's rules. Bridge to the harder question: how can two parties establish a shared key?

### Episode 04 — Public-key cryptography and key exchange

**Opening:** “How do strangers agree on a secret over a network everyone can observe?” Introduce public and private keys and the intuition of a key-agreement protocol without claiming that public-key cryptography magically hides every detail.

**Narration and visual:** Show two endpoints exchanging public values over an observable channel and independently deriving shared secret material. Then place an impostor between them: key agreement alone does not authenticate the peer.

**Close:** Explain that authenticated key exchange combines key agreement with identity checks and protocol rules. Avoid hand-computing real parameters; use a conceptual toy illustration and point learners to standardized libraries. Next distinguish key agreement from signatures.

### Episode 05 — Digital signatures and identity

**Opening:** “A valid signature proves something about a key; how do we know whose key it is?” Define signing with a private key and verification with a public key.

**Narration and visual:** Animate a document being signed, passed to a verifier, and checked. Replace one document byte to show verification fail. Then show a certificate authority or another trust mechanism binding a public key to a name; distinguish that binding from proof of the human author's intent.

**Close:** Signatures support integrity and key-based authenticity, not secrecy. Summarize certificate trust and key scope. Lead into the operational question that underpins all these primitives: who creates, stores, rotates, and revokes keys?

### Episode 06 — Key management and lifecycle

**Opening:** “Strong algorithms do not help if the key is copied into a public repository.” Follow one service key from generation through use, rotation, backup, revocation, and retirement.

**Narration and visual:** Show a lifecycle timeline with ownership and access boundaries. Highlight separation of keys by purpose, protected storage, least privilege, auditability, recovery, and a compromised-key response.

**Try it and close:** Sketch a key-management plan for a toy application without generating or publishing real secrets. Ask what happens if the key is unavailable or exposed. State that encryption design is also an operational and organizational design. Next apply these ideas to a real protocol.

### Episode 07 — TLS as a case study in protocol composition

**Opening:** “The padlock in a browser is not one algorithm.” Explain the high-level goals of Transport Layer Security: negotiate compatible parameters, authenticate the server, establish traffic keys, and protect records.

**Narration and visual:** Trace a simplified handshake from ClientHello through server authentication and protected application data. Label the messages as conceptual, then connect each step to the current TLS 1.3 specification. Explain that certificate validation and correct endpoint naming matter.

**Close:** A protocol coordinates several primitives and state transitions; reading one primitive's description is not enough to validate a protocol. Invite learners to inspect a certificate for a service they are authorized to use, not to infer security from a lock icon alone.

### Episode 08 — Implementation pitfalls and side channels

**Opening:** “Can mathematically correct encryption leak a secret through its implementation?” Introduce side channels as information exposed through timing, memory access, power use, error behavior, or logs.

**Narration and visual:** Compare two conceptual execution traces whose outputs are identical but timing differs based on a secret. Explain constant-time implementation as one mitigation, then name other common failure sources: unsafe randomness, encoding ambiguity, misuse of APIs, and verbose secret-bearing errors.

**Try it and close:** Review documentation for a maintained cryptographic library and identify which unsafe choices its high-level API prevents. Do not write a vulnerable implementation for a public target. End with the rule: prefer vetted libraries and expert review for consequential systems.

### Episode 09 — Post-quantum cryptography and migration

**Opening:** “Why inventory cryptography before a quantum computer can break today's public-key systems?” Explain the distinction between current practical risk and long-lived confidentiality exposed to future decryption.

**Narration and visual:** Draw data encrypted today, an adversary recording it, and a possible future decryption capability. Contrast this “harvest now, decrypt later” concern with the separate problem of replacing deployed algorithms and certificates.

**Close:** Introduce post-quantum standards, crypto agility, inventory, testing, and staged migration. Avoid unsupported dates or claims that all cryptography is broken; symmetric cryptography and hashes have different considerations. Point to current NIST guidance.

### Episode 10 — Capstone: design a protected data flow

**Opening:** “Can we explain the security property from the user's need all the way to the key lifecycle?” Revisit the private-note scenario from Episode 1.

**Narration and visual:** Build the flow together: classify data, state the threat model, choose a maintained library and protocol, locate keys, authenticate context, handle errors, plan rotation, and define recovery. Mark trust boundaries and what remains unprotected.

**Try it and close:** Have learners produce a one-page design with a diagram, assumptions, tests, and residual risks. The finish is not a custom cipher or a claim of perfect security; it is a reviewable design whose guarantees and limits are clear.

## Essential distinctions

* **Encryption** aims to keep content confidential. Modern authenticated encryption also detects tampering.
* **A cryptographic hash** maps arbitrary-length input to a fixed-size digest; it does not encrypt or prove who created the input.
* **A message authentication code** provides integrity and authenticity to parties sharing a secret key.
* **A digital signature** lets a verifier check a message using a public key; the binding between that key and an identity must still be established.
* **Key exchange** establishes shared secret material over a channel; it does not by itself prove who the peer is.
* **Password hashing** uses a deliberately expensive, salted password-hashing scheme; a fast general-purpose hash is not an appropriate substitute.

These guarantees depend on assumptions about keys, randomness, implementation, and protocol context.

## Practice projects

* Use a maintained library to encrypt and authenticate a file locally. Document where the key comes from, how the nonce is handled, and what happens after corruption.
* Verify a digital signature over a test artifact and explain how you decided which public key to trust.
* Inspect the certificate information for a service you are authorized to use, then read the relevant official TLS documentation. Observation is not a security audit.
* Design a key-rotation and recovery plan for a toy application. Include who can access keys and what happens when a key is suspected compromised.

Do not put real secrets in demonstrations or commit keys to source control. Do not design a custom cryptographic primitive for real protection.

## Classic and authoritative references

* [Handbook of Applied Cryptography](https://cacr.uwaterloo.ca/hac/) — Menezes, van Oorschot & Vanstone; a comprehensive reference available online.
* [A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/) — Boneh & Shoup; detailed, freely available course text.
* [Cryptography Engineering](https://www.schneier.com/books/cryptography-engineering/) — Ferguson, Schneier & Kohno; practical design and implementation perspective.
* [Crypto 101](https://www.crypto101.io/) — a free introduction to core concepts.
* [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446) — primary protocol specification.
* [NIST Cryptography Standards and Guidelines](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines) — official standards and guidance.
* [NIST Post-Quantum Cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography) — standards, announcements, and migration context.
* [libsodium documentation](https://doc.libsodium.org/) — example of a modern library with high-level APIs; follow its current guidance.

## A secure-use rule

Prefer vetted, maintained cryptographic libraries and high-level constructions. Choose algorithms and parameters from current standards, preserve key separation, use authenticated encryption where appropriate, and have a qualified reviewer assess high-impact designs. Understanding the mathematics helps you ask better questions; it does not make custom cryptography safe.
