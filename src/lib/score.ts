import { questions } from "../data/questions";
import { typeOrder, type TypeSlug } from "./types";

type Scores = Record<TypeSlug, number>;
type Result = {
  slug: TypeSlug;
  scores: Scores;
  tiedBy: "primaryCount" | "firstPick" | "order" | null;
};

function zeroes(): Scores {
  return { guin: 0, jeompeu: 0, munseo: 0, jaemul: 0, hoebok: 0, jeongni: 0, idong: 0, pyohyeon: 0 };
}

// answers contains zero-based option indices in question order.
export function scoreTest(answers: number[]): Result {
  if (answers.length !== questions.length) throw new RangeError("응답 개수를 확인해 주세요.");
  const scores = zeroes();
  const primaryCount = zeroes();
  for (let i = 0; i < answers.length; i++) {
    const option = questions[i].options[answers[i]];
    if (!option) throw new RangeError("보기 번호를 확인해 주세요.");
    scores[option.primary] += 3;
    scores[option.secondary]++;
    primaryCount[option.primary]++;
  }

  const topScore = Math.max(...typeOrder.map(type => scores[type]));
  const leaders = typeOrder.filter(type => scores[type] === topScore);
  if (leaders.length === 1) return { slug: leaders[0], scores, tiedBy: null };

  const mostPicks = Math.max(...leaders.map(type => primaryCount[type]));
  const tied = leaders.filter(type => primaryCount[type] === mostPicks);
  if (tied.length === 1) return { slug: tied[0], scores, tiedBy: "primaryCount" };

  // ‘먼저 선택’은 동점 후보 중 처음으로 주 유형에 등장한 답으로 판단한다.
  for (let i = 0; i < answers.length; i++) {
    const slug = questions[i].options[answers[i]].primary;
    if (tied.includes(slug)) return { slug, scores, tiedBy: "firstPick" };
  }
  return { slug: tied[0], scores, tiedBy: "order" };
}
