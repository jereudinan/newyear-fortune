import assert from "node:assert/strict";
import test from "node:test";
import { scoreTest } from "../src/lib/score";

test("12개 답변의 주 유형과 보조 유형에 3점과 1점을 더한다", () => {
  const answers = Array.from("133332113102", Number);
  assert.deepEqual(scoreTest(answers), {
    slug: "hoebok",
    scores: { guin: 4, jeompeu: 7, munseo: 5, jaemul: 7, hoebok: 9, jeongni: 7, idong: 4, pyohyeon: 5 },
    tiedBy: null,
  });
});

test("점프와 이동이 9점이면 주 유형으로 세 번 고른 이동이 앞선다", () => {
  const result = scoreTest(Array.from("102023230011", Number));
  assert.equal(result.tiedBy, "primaryCount");
  assert.equal(result.slug, "idong");
});

test("정리와 회복이 8점에 두 번씩이면 먼저 고른 정리가 앞선다", () => {
  const result = scoreTest(Array.from("212130113133", Number));
  assert.equal(result.tiedBy, "firstPick");
  assert.equal(result.slug, "jeongni");
});

test("답변이 부족하거나 보기 번호가 범위를 벗어나면 채점하지 않는다", () => {
  assert.throws(() => scoreTest([]), RangeError);
  assert.throws(() => scoreTest(Array(12).fill(4)), RangeError);
});
