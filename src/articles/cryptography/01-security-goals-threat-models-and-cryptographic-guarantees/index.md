# Security Goals, Threat Models, and Cryptographic Guarantees

Cryptography is easiest to misuse when people choose an algorithm before defining the problem. Begin with the information to protect, the adversary's capabilities, and the security property the system needs; then select a standard construction that offers that property under clear assumptions.

## State the goal

Suppose an application stores a private note. Does it need to keep the note unreadable from someone who obtains the storage file? Must it detect unauthorized changes? Does a recipient need evidence that a specific key signed a message? Does the application need to verify a server's identity before sending credentials?

Those are different goals. Confidentiality, integrity, authentication, and non-repudiation are related but not interchangeable. Encryption can hide content without detecting modification if used in an unsuitable mode. A hash can detect accidental changes only if the expected digest is trusted; an attacker who can replace both data and digest defeats that check. A signature authenticates a key's action, but it does not automatically prove the real-world identity or intent of the person associated with that key.

## Model the adversary and the system

Describe what an adversary can observe, change, inject, replay, or control. Can they read a stolen disk? Intercept network traffic? Submit requests as an ordinary user? Compromise an endpoint? The answer changes which protections matter.

Also identify what is outside the cryptographic boundary. If a device is already compromised while a user types a secret, encryption at rest may not protect it. If an application exposes plaintext to an authorized process, the cipher cannot stop that process from copying it. Cryptography protects a specific boundary; it is not a substitute for access control, endpoint security, or operational policy.

## What encryption can and cannot do

With appropriate algorithms, keys, and implementation, encryption can make intercepted or stolen ciphertext computationally infeasible to read. Authenticated encryption can also detect unauthorized changes to ciphertext and associated metadata.

Encryption does not automatically hide all metadata, prevent deletion, establish the identity of a remote party, prevent denial of service, or protect data after decryption. It cannot compensate for a leaked key, an unsafe endpoint, or an application that sends plaintext to the wrong recipient.

## Select a standard construction, not a home-made combination

Use a maintained library that exposes a high-level authenticated-encryption API for data protection. Follow the library's rules for nonce uniqueness and key use. For passwords, use a password-hashing function designed to resist guessing; do not encrypt passwords for later comparison or store a bare fast hash.

For secure communication, use a well-reviewed protocol such as current TLS rather than composing encryption and authentication yourself. Protocols must handle identity, negotiation, replay, downgrade, key derivation, and errors together.

## A small design exercise

For a local demonstration app that stores a file:

1. State the asset, the attacker you are considering, and the specific property required.
2. Decide whether the application can access the plaintext and where keys are stored.
3. Choose a maintained library's documented high-level API and follow its current requirements.
4. Test that tampering is detected and that a wrong key fails closed.
5. Write down what the design does not protect, such as a compromised unlocked device or deletion of the file.

Use synthetic data and throwaway keys. This exercise is about translating goals into assumptions—not creating a production protocol.

## The key mental model

Cryptography offers conditional guarantees: if the construction is appropriate, its assumptions hold, and implementation and key management are sound, then a stated property should be achieved. Start with the property and threat model; treat the algorithm as one component in a wider system.

### Further reading

* [A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/) — Boneh & Shoup.
* [Handbook of Applied Cryptography](https://cacr.uwaterloo.ca/hac/) — Menezes, van Oorschot & Vanstone.
* [NIST Cryptographic Standards and Guidelines](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines) — current authoritative guidance.
* [Cryptography learning path](/articles/cryptography/) — full progression, projects, and reference shelf.
