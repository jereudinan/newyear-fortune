import { questions } from "../src/data/questions";
import { results } from "../src/data/results";
import { scoreTest } from "../src/lib/score";
import { typeOrder, type TypeSlug } from "../src/lib/types";

const counts = Object.fromEntries(typeOrder.map(slug => [slug, 0])) as Record<TypeSlug, number>;
const answers = Array<number>(questions.length).fill(0);
const total = 4 ** answers.length;

for (let i = 0; i < total; i++) {
  // Each successive pair of bits encodes one of four options.
  for (let q = 0; q < answers.length; q++) answers[q] = (i >>> (2 * q)) & 3;
  counts[scoreTest(answers).slug]++;
}

console.log(`전체 ${total.toLocaleString("en-US")}개 조합`);
for (const slug of typeOrder) {
  const percent = (counts[slug] / total) * 100;
  const ok = percent >= 10 && percent <= 15;
  console.log(results[slug].name, slug, counts[slug], percent.toFixed(4) + "%", ok ? "PASS" : "FAIL");
  if (!ok) process.exitCode = 1;
}
