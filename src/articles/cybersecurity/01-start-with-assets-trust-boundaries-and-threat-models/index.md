# Start with Assets, Trust Boundaries, and Threat Models

Security work becomes more useful when it starts with a system and its users, not with a list of scary attack names. A threat model makes assumptions visible: what the system protects, where trust changes, what could go wrong, and which defenses are worth verifying.

## Start from what matters

Consider a small service that stores private reading notes. Its assets may include the notes, account credentials, recovery process, availability, and audit records. Different users have different legitimate powers: a reader can view their own notes; an administrator may manage service health; a support worker may need narrowly scoped troubleshooting access.

Confidentiality, integrity, and availability are common security goals, but they are not the complete requirement. Authenticity, accountability, privacy, recoverability, and safety may matter too. State which properties matter for this service and what harm a failure could cause.

## Draw the system and its boundaries

Sketch users, clients, application services, storage, identity providers, and external dependencies. Draw the paths that data and commands travel. Mark where control changes: browser to server, one service to another, application to database, or operator to production environment.

A trust boundary is not a claim that one side is good and the other bad. It is a reminder that assumptions change. A browser can be modified by its user; an external service can be unavailable; an internal network does not make every caller trustworthy. Validate requests and enforce access where the protected resource is controlled.

## Ask how the design could be misused

For each asset and flow, ask:

* Who can initiate this action, and how is identity established?
* What authorization decision is made, and where?
* Can the data be read, changed, replayed, or exposed to the wrong person?
* What happens if a dependency is slow or unavailable?
* Which secrets or privileged operations exist, and who can reach them?
* What evidence would help detect and investigate a problem?

This is structured design reasoning, not a recipe for attacking a real target. Keep demonstrations in a local, authorized lab.

## Turn a concern into a verifiable control

“Prevent unauthorized access” is too broad to test. “Every note read is scoped by the authenticated account on the server, and an automated test confirms that one account cannot retrieve another account's note” is more specific. It names a control and evidence.

Controls should be layered. Strong authentication does not replace authorization. Encryption does not replace key management or access control. Logging does not prevent misuse, but it can support detection and response. For each control, identify its owner, failure mode, and verification method.

## A small threat-model exercise

Use a toy application or diagram, not a production service:

1. Write a one-paragraph system description and name its users.
2. List the most important assets and the security properties each needs.
3. Draw components, data flows, and trust boundaries.
4. Write five plausible misuse or failure scenarios.
5. For each, choose a mitigation and evidence that would show it is working.
6. Record one accepted residual risk and the person or team who should review it.

Avoid false precision. A score can help compare risks, but it does not make uncertain assumptions disappear. Review the model when data, users, privileges, or dependencies change.

## Security is a continuing engineering practice

A threat model is most valuable when it changes implementation and testing. It gives developers, operators, and decision-makers a shared way to discuss risk, including what cannot be fixed immediately. The goal is not to promise perfect security; it is to make the system's protections deliberate, testable, and improvable.

### Further reading

* [Threat Modeling](https://shostack.org/books/threat-modeling) — Adam Shostack.
* [Security Engineering](https://www.cl.cam.ac.uk/~rja14/book.html) — Ross Anderson.
* [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/) — testable requirements.
* [Cybersecurity learning path](/articles/cybersecurity/) — full defensive curriculum and references.
