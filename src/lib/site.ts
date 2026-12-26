import type { Metadata } from "next";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
export const siteName = "2027 신년운세 테스트";
export const homeTitle = "2027 신년운세 테스트 — 12문항, 1분 만에 보는 내년 한 줄 운세";
export const homeDescription = "12문항, 1분이면 끝나는 2027 신년운세 테스트. 띠와 마음만 고르면 2027년(정미년) 한 줄 운세와 올해의 미션을 알려 드려요. 무료, 가입 없음.";

export function pageMetadata(title: string, description: string, path: string, image = "default"): Metadata {
  const url = new URL(path, siteUrl);
  const images = [{ url: new URL(`/og/${image}.png`, siteUrl), width: 1200, height: 630, alt: title }];
  return {
    metadataBase: siteUrl,
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, locale: "ko_KR", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
