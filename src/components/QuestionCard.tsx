import { useEffect, useState } from "react";
import type { Question } from "@/lib/types";
import { Progress } from "./Progress";

type Props = {
  question: Question;
  total: number;
  answer: (index: number) => void;
  previous: () => void;
};

export function QuestionCard({ question, total, answer, previous }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    if (picked === null) return;
    const timer = window.setTimeout(() => answer(picked), 150);
    return () => window.clearTimeout(timer);
  }, [picked, answer]);

  return (
    <>
      <Progress step={question.id} total={total} />
      <h1>{question.text}</h1>
      <div className="grid gap-3">
        {question.options.map(({ text }, index) => (
          <button className="choice option" key={text}
            disabled={picked !== null} aria-pressed={picked === index}
            onClick={() => setPicked(index)}>
            <span aria-hidden="true">{index + 1}</span>{text}
          </button>
        ))}
      </div>
      <button className="back" disabled={picked !== null} onClick={previous}>
        <span aria-hidden="true">←</span> 이전
      </button>
    </>
  );
}
