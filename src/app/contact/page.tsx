import { pageMetadata, siteName } from "@/lib/site";

export const metadata = pageMetadata(`문의 — ${siteName}`,
  "2027 신년운세 테스트 이용 중 발견한 오류를 제보하거나 의견을 보낼 수 있는 이메일 안내입니다.", "/contact/");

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
