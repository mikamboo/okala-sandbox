/** The first letter of a word, with the accents that have no precomposed form. */
const FIRST_LETTER = /\p{L}\p{M}*/u;

/** Gives the uppercase first letter of each word of a name: `Ada Lovelace` gives `AL`. */
export function initials(name: string): string {
  return (
    name
      .normalize("NFC")
      .split(/\s+/)
      .map((word) => FIRST_LETTER.exec(word)?.[0] ?? "")
      // Uppercasing can make an accent composable: `i` with a combining dot becomes `İ`.
      .map((letter) => letter.toUpperCase().normalize("NFC"))
      .join("")
  );
}
