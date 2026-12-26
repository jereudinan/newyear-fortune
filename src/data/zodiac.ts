export const zodiac = [
  { name: "쥐", emoji: "🐭" },
  { name: "소", emoji: "🐮" },
  { name: "호랑이", emoji: "🐯" },
  { name: "토끼", emoji: "🐰" },
  { name: "용", emoji: "🐲" },
  { name: "뱀", emoji: "🐍" },
  { name: "말", emoji: "🐴" },
  { name: "양", emoji: "🐑" },
  { name: "원숭이", emoji: "🐵" },
  { name: "닭", emoji: "🐔" },
  { name: "개", emoji: "🐶" },
  { name: "돼지", emoji: "🐷" },
] as const;

export type Zodiac = (typeof zodiac)[number]["name"];

export function isZodiac(value: unknown): value is Zodiac {
  return zodiac.some(({ name }) => name === value);
}

export const zodiacNote = "2027년은 정미년(丁未) · 양띠의 해예요. 띠 기준일은 양력 1월 1일이라 입춘(2월 4일)이나 설날(2월 7일) 기준과 다를 수 있어요.";
