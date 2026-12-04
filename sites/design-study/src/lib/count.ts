const words: Record<number, string> = {
  14: "fourteen",
  15: "fifteen",
  16: "sixteen",
  17: "seventeen",
  18: "eighteen",
  19: "nineteen",
  20: "twenty",
};

export function countWord(n: number): string {
  const word = words[n];
  if (!word) throw new Error(`countWord: no word for ${n}, the map covers 14 to 20`);
  return word;
}
