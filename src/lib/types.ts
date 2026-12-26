export const typeOrder = [
  "guin", "jeompeu", "munseo", "jaemul", "hoebok", "jeongni", "idong", "pyohyeon",
] as const;

export type TypeSlug = (typeof typeOrder)[number];

type Option = { text: string; primary: TypeSlug; secondary: TypeSlug };
export type Question = {
  id: number;
  text: string;
  options: [Option, Option, Option, Option];
};

type Triple = [string, string, string];
export type Fortune = {
  slug: TypeSlug;
  emoji: string;
  name: string;
  title: string;
  description: Triple;
  keywords: Triple;
  caution: string;
  mission: string;
  months: Triple;
  color: string;
  colorHex: string;
  match: TypeSlug;
  matchReason: string;
};
