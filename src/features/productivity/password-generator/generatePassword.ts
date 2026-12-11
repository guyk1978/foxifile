export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeConfusing: boolean;
};

export type GeneratedPassword = {
  password: string;
  alphabetSize: number;
  entropyBits: number;
};

const CHARACTER_GROUPS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/\\|~",
} as const;

const CONFUSING_CHARACTERS = new Set(["O", "0", "l", "1"]);

function getSecureRandomInt(maxExclusive: number): number {
  if (!Number.isSafeInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > 256) {
    throw new Error("Invalid random range.");
  }

  const cryptoProvider = globalThis.crypto;

  if (!cryptoProvider?.getRandomValues) {
    throw new Error("Secure random generation is not available.");
  }

  const limit = Math.floor(256 / maxExclusive) * maxExclusive;
  const randomValues = new Uint8Array(1);

  do {
    cryptoProvider.getRandomValues(randomValues);
  } while (randomValues[0] >= limit);

  return randomValues[0] % maxExclusive;
}

function secureShuffle(characters: string[]): void {
  for (let index = characters.length - 1; index > 0; index--) {
    const swapIndex = getSecureRandomInt(index + 1);
    [characters[index], characters[swapIndex]] = [
      characters[swapIndex],
      characters[index],
    ];
  }
}

export function generatePassword(options: PasswordOptions): GeneratedPassword {
  const length = Math.floor(options.length);

  if (!Number.isFinite(options.length) || length < 8 || length > 64) {
    throw new Error("Password length must be between 8 and 64.");
  }

  const selectedGroups = [
    options.uppercase ? CHARACTER_GROUPS.uppercase : "",
    options.lowercase ? CHARACTER_GROUPS.lowercase : "",
    options.numbers ? CHARACTER_GROUPS.numbers : "",
    options.symbols ? CHARACTER_GROUPS.symbols : "",
  ].filter(Boolean);

  if (selectedGroups.length === 0) {
    throw new Error("Select at least one character group.");
  }

  if (selectedGroups.length > length) {
    throw new Error("Password length is too short for the selected groups.");
  }

  const filteredGroups = selectedGroups.map((group) => {
    if (!options.excludeConfusing) {
      return group;
    }

    return [...group]
      .filter((character) => !CONFUSING_CHARACTERS.has(character))
      .join("");
  });

  const availableGroups = filteredGroups.filter((group) => group.length > 0);

  if (availableGroups.length === 0) {
    throw new Error("No characters are available with the selected options.");
  }

  const alphabet = [...new Set(availableGroups.join(""))];

  if (alphabet.length === 0) {
    throw new Error("No characters are available.");
  }

  const characters: string[] = [];

  for (const group of availableGroups) {
    characters.push(group[getSecureRandomInt(group.length)]);
  }

  while (characters.length < length) {
    characters.push(alphabet[getSecureRandomInt(alphabet.length)]);
  }

  secureShuffle(characters);

  return {
    password: characters.join(""),
    alphabetSize: alphabet.length,
    entropyBits: length * Math.log2(alphabet.length),
  };
}