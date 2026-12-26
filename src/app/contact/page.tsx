import { pageMetadata, siteName } from "@/lib/site";

export const metadata = pageMetadata(`문의 — ${siteName}`, "테스트 관련 문의 이메일", "/contact/");

export default function Contact() {
  return (
    <article className="article text-center">
      <h1>문의</h1>
      <p>테스트에 대한 의견이나 오류 제보는 이메일로 보내 주세요.</p>
      {/* TODO: 운영자 이메일로 교체 */}
      <a href="mailto:hello@example.com">hello@example.com</a>
    </article>
  );
}
