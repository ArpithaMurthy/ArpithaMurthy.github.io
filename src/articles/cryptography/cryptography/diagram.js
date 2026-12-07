export default {
  slug: "cryptographic-message-flow",
  title: "A protected message with authenticated encryption",
  concerns: "Key ownership | unique nonce | authenticated metadata | fail closed",
  animate: true,
  reference: [
    [["Sender", "plaintext + associated metadata"]],
    [["Trusted crypto library", "key + unique nonce + AEAD"]],
    [["Untrusted channel", "ciphertext + authentication tag"]],
    [["Receiver verifies", "same context + correct key"]],
    [["Decision", "valid tag: accept · invalid: reject"]],
  ],
};
