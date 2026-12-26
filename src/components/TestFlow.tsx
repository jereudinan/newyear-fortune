"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import { isZodiac, type Zodiac } from "@/data/zodiac";
import { scoreTest } from "@/lib/score";
import { Landing } from "./Landing";
import { QuestionCard } from "./QuestionCard";
import { ZodiacPicker } from "./ZodiacPicker";

const storageKey = "fortune-2027-progress";
type Progress = { step: "zodiac" } | { step: "quiz"; z: Zodiac | null; answers: number[] };

function readProgress(): Progress | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (data?.step === "zodiac") return { step: "zodiac" };
    if (data?.step === "quiz" && (data.z === null || isZodiac(data.z))
      && Array.isArray(data.answers) && data.answers.length < questions.length
      && data.answers.every((n: number) => Number.isInteger(n) && n >= 0 && n < 4)) {
      return { step: "quiz", z: data.z, answers: data.answers };
    }
  } catch { /* 저장 공간을 사용할 수 없으면 새로 시작한다. */ }
  return null;
}

function saveProgress(progress: Progress | null) {
  try {
    if (progress) sessionStorage.setItem(storageKey, JSON.stringify(progress));
    else sessionStorage.removeItem(storageKey);
  } catch { /* 브라우저에서 저장을 차단해도 테스트는 계속할 수 있다. */ }
}

export function TestFlow({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [progress, setProgress] = useState<Progress | null>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    function restore() {
      const landing = location.hash === "#faq" || location.hash === "#home";
      setProgress(landing ? null : readProgress());
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  useEffect(() => {
    if (!progress) {
      if (location.hash === "#faq") document.getElementById("faq")?.scrollIntoView();
      return;
    }
    panel.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [progress]);

  function go(next: Progress) {
    if (location.hash) history.replaceState(history.state, "", "/");
    saveProgress(next);
    setProgress(next);
  }

  function answer(index: number) {
    if (progress?.step !== "quiz") return;
    const answers = [...progress.answers, index];
    if (answers.length < questions.length) {
      go({ ...progress, answers });
      return;
    }
    const { slug } = scoreTest(answers);
    saveProgress(null);
    router.push(`/r/${slug}/` + (progress.z ? `?z=${encodeURIComponent(progress.z)}` : ""));
  }

  return (
    <>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {progress?.step === "quiz" ? `${questions.length}문항 중 ${progress.answers.length + 1}번째 문항`
          : progress ? "띠 선택" : ""}
      </div>
      {!progress ? (
        <>
          <Landing start={() => go({ step: "zodiac" })} />
          {children}
        </>
      ) : (
        <section className="test-panel" tabIndex={-1} ref={panel}>
          {progress.step === "zodiac"
            ? <ZodiacPicker choose={z => go({ step: "quiz", z, answers: [] })} />
            : <QuestionCard key={progress.answers.length}
                question={questions[progress.answers.length]} total={questions.length}
                answer={answer}
                previous={() => go(progress.answers.length
                  ? { ...progress, answers: progress.answers.slice(0, -1) }
                  : { step: "zodiac" })} />}
        </section>
      )}
    </>
  );
}
