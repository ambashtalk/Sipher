import { CipherConfig } from "./types/cipher";

export const CIPHER_CONFIGS: Record<string, CipherConfig> = {
  affine: {
    name: "affine",
    label: "Affine Cipher",
    description: "A type of monoalphabetic substitution cipher where each letter in an alphabet is mapped to its numeric equivalent, encrypted using a simple mathematical function.",
    params: [
      { name: "a", label: "Value of A", type: "number", defaultValue: 7 },
      { name: "b", label: "Value of B", type: "number", defaultValue: 3 },
    ],
  },
  atbash: {
    name: "atbash",
    label: "Atbash Cipher",
    description: "A substitution cipher with a specific key where the letters of the alphabet are reversed.",
    params: [],
  },
  baconian: {
    name: "baconian",
    label: "Baconian Cipher",
    description: "A method of steganographic message encoding that uses two different typefaces.",
    params: [],
  },
  caesar: {
    name: "caesar",
    label: "Caesar Cipher",
    description: "A substitution cipher where each letter in the plaintext is replaced by a letter some fixed number of positions down the alphabet.",
    params: [
      { name: "shift", label: "Shift", type: "number", defaultValue: 3 },
    ],
  },
  playfair: {
    name: "playfair",
    label: "Playfair Cipher",
    description: "A manual symmetric encryption technique that was the first literal digraph substitution cipher.",
    params: [
      { name: "key", label: "Key", type: "text", defaultValue: "KEYWORD" },
    ],
  },
  "polybius-square": {
    name: "polybius-square",
    label: "Polybius Square",
    description: "An ancient Greek device for fractionating plaintext characters so that they can be represented by a smaller set of symbols.",
    params: [],
  },
  rot13: {
    name: "rot13",
    label: "ROT13",
    description: "A simple substitution cipher that replaces a letter with the 13th letter after it in the alphabet.",
    params: [],
  },
  vigenere: {
    name: "vigenere",
    label: "Vigenère Cipher",
    description: "A method of encrypting alphabetic text by using a series of interwoven Caesar ciphers, based on the letters of a keyword.",
    params: [
      { name: "key", label: "Key", type: "text", defaultValue: "SECRET" },
    ],
  },
  xor: {
    name: "xor",
    label: "XOR Cipher",
    description: "A simple additive cipher that operates according to the principles of Boolean logic.",
    params: [
      { name: "key", label: "Key", type: "text", defaultValue: "K" },
    ],
  },
};
