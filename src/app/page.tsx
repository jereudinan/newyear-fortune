import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { TestFlow } from "@/components/TestFlow";
import { faq } from "@/data/faq";
import { results } from "@/data/results";
import { typeOrder } from "@/lib/types";
import { homeDescription, homeTitle, pageMetadata, siteName, siteUrl } from "@/lib/site";

const naver = process.env.NAVER_SITE_VERIFICATION?.trim() || "86a4ba7360603001e6f12c3b3a378e41b0295256";
export const metadata: Metadata = {
  ...pageMetadata(homeTitle, homeDescription, "/"),
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
    other: { "naver-site-verification": naver },
  },
};

const types = typeOrder.map(slug => results[slug]);
const structuredData = {
  "@graph": [
    {
      "@type": "WebSite", "@id": siteUrl.href + "#website", name: siteName,
      url: siteUrl.href, description: homeDescription, inLanguage: "ko",
    },
    {
      "@type": "FAQPage", "@id": siteUrl.href + "#faq", inLanguage: "ko",
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "ItemList", name: "2027 신년운세 8가지 유형",
      itemListElement: types.map(({ slug, name, title }, index) => ({
        "@type": "ListItem", position: index + 1, name: `${name}형 · ${title}`,
        url: new URL(`/r/${slug}/`, siteUrl).href,
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />
      <TestFlow>
        <section className="type-directory" aria-labelledby="types">
          <h2 id="types">2027 신년운세 8가지 유형</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {types.map(({ slug, emoji, name, title }) => (
              <li key={slug}>
                <a href={`/r/${slug}/`} className="choice">
                  <span aria-hidden="true">{emoji}</span>
                  <strong>{name}형</strong>
                  <span>{title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </TestFlow>
    </>
  );
}
