import type { Metadata } from "next";

const productionUrl = "https://fortune.rodislab.com/";
export const contactEmail = "help@rodislab.com";

function getSiteUrl() {
  const override = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const dev = process.env.NODE_ENV === "development";
  const url = new URL(override || (dev ? "http://localhost:3000" : productionUrl));
  // A local development override must never become a public canonical URL.
  if (!dev && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    return new URL(productionUrl);
  }
  if ((!dev && url.protocol !== "https:") || !["http:", "https:"].includes(url.protocol)
      || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL에는 경로가 없는 HTTPS 사이트 주소를 지정해 주세요.");
  }
  return url;
}

export const siteUrl = getSiteUrl();
export const siteName = "2027 신년운세 테스트";
export const homeTitle = "2027 신년운세 테스트 | 12문항으로 보는 무료 운세와 새해 미션";
export const homeDescription = "1분이면 끝나는 무료 2027 신년운세 테스트. 12문항에 답하고 정미년 나의 운세 유형, 새해 미션, 행운의 달과 색을 확인하세요. 가입이나 생년월일 입력 없이 참여할 수 있어요.";

export function pageMetadata(title: string, description: string, path: string, image = "default"): Metadata {
  const url = new URL(path, siteUrl);
  const images = [{ url: new URL(`/og/${image}.png`, siteUrl), width: 1200, height: 630,
    alt: image === "default" ? siteName : title }];
  return {
    title,
    description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, locale: "ko_KR", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
