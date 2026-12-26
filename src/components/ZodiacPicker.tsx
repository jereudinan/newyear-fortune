import { zodiac, zodiacNote, type Zodiac } from "@/data/zodiac";

export function ZodiacPicker({ choose }: { choose: (z: Zodiac | null) => void }) {
  return (
    <>
      <h1>나의 띠를 골라 주세요</h1>
      <p className="note">{zodiacNote}</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
        {zodiac.map(({ name, emoji }) => (
          <button className="choice animal" key={name} onClick={() => choose(name)}>
            <span aria-hidden="true">{emoji}</span>{name}띠
          </button>
        ))}
      </div>
      <button className="back" onClick={() => choose(null)}>건너뛰기 <span aria-hidden="true">→</span></button>
    </>
  );
}
