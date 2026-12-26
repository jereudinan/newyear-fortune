import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { ResultCard } from "@/components/ResultCard";
import { ShareButtons } from "@/components/ShareButtons";
import { results } from "@/data/results";
import { typeOrder, type Fortune } from "@/lib/types";
import { pageMetadata, siteName, siteUrl } from "@/lib/site";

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

function resultTitle(r: Fortune) {
  return `${r.name}형 · ${r.title} | ${siteName}`;
}

export async function generateMetadata({ params }: Props) {
  const r = await getResult(params);
  return pageMetadata(resultTitle(r), r.description[0], `/r/${r.slug}/`, r.slug);
}

export default async function ResultPage({ params }: Props) {
  const result = await getResult(params);
  const match = results[result.match];
  const url = new URL(`/r/${result.slug}/`, siteUrl).href;
  return (
    <>
      <JsonLd data={{
        "@type": "WebPage",
        name: resultTitle(result),
        url,
        inLanguage: "ko",
        description: result.description[0],
        image: new URL(`/og/${result.slug}.png`, siteUrl).href,
        isPartOf: { "@id": siteUrl.href + "#website" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: siteName, item: siteUrl.href },
            { "@type": "ListItem", position: 2, name: `${result.name}형`, item: url },
          ],
        },
      }} />
      <AdSlot id="ad-result-top" />
      <nav aria-label="현재 위치" className="breadcrumbs flex items-center gap-2">
        <a href="/">{siteName}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{result.name}형</span>
      </nav>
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
