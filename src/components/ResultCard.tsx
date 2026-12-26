import { Suspense } from "react";
import Image from "next/image";
import type { Fortune } from "@/lib/types";
import { siteName, siteUrl } from "@/lib/site";
import { CardZodiac } from "./CardZodiac";

export function ResultCard({ result }: { result: Fortune }) {
  return (
    <section id="result-card">
      <div className="card-frame">
        <div className="card-logo"><span className="seal" aria-hidden="true">福</span>{siteName}</div>
        <Image className="sheep" src="/sheep.webp" width={1536} height={1024} alt="" preload />
        <h1>
          <span>{result.emoji} {result.name}형</span>
          2027년, {result.title}
        </h1>
        <ul className="flex gap-2">
          {result.keywords.map(word => <li key={word}>#{word}</li>)}
        </ul>
        <p className="card-zodiac"><Suspense fallback={null}><CardZodiac /></Suspense></p>
        <p className="card-domain">{siteUrl.host}</p>
      </div>
    </section>
  );
}
