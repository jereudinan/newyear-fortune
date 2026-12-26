import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { ResultCard } from "@/components/ResultCard";
import { ShareButtons } from "@/components/ShareButtons";
import { results } from "@/data/results";
import { typeOrder } from "@/lib/types";
import { pageMetadata, siteName } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return typeOrder.map(slug => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getResult(params: Props["params"]) {
  const { slug } = await params;
  const type = typeOrder.find(item => item === slug);
  if (!type) notFound();
  return results[type];
}

export async function generateMetadata({ params }: Props) {
  const r = await getResult(params);
  return pageMetadata(`2027년 ${r.title} · ${r.name} — ${siteName}`,
    r.description[0], `/r/${r.slug}/`, r.slug);
}

export default async function ResultPage({ params }: Props) {
  const result = await getResult(params);
  const match = results[result.match];
  return (
    <>
      <AdSlot id="ad-result-top" />
      <article className="result">
        <ResultCard result={result} />
        <div className="details">
          {result.description.map(text => <p key={text}>{text}</p>)}
          <dl>
            <dt>조심할 것</dt><dd>{result.caution}</dd>
            <dt>2027년 미션</dt><dd>{result.mission}</dd>
            <dt>행운의 달</dt><dd>{result.months.join(" · ")}</dd>
            <dt>행운의 색</dt>
            <dd className="flex items-center gap-2">
              <span className="size-4 rounded-full" style={{ backgroundColor: result.colorHex }} />
              {result.color}
            </dd>
          </dl>
          <p className="match">
            잘 맞는 유형: <a href={`/r/${match.slug}/`}>{match.emoji} {match.name}형</a> — {result.matchReason}
          </p>
          <ShareButtons slug={result.slug} />
        </div>
      </article>
    </>
  );
}
