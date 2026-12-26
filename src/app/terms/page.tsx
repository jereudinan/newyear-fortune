import { pageMetadata, siteName } from "@/lib/site";

export const metadata = pageMetadata(`이용약관 — ${siteName}`, "테스트 이용 목적과 책임 범위", "/terms/");

export default function Terms() {
  return (
    <article className="article">
      <h1>이용약관</h1>
      <h2>이용 목적</h2>
      <p>이 테스트는 재미로 보는 오락 콘텐츠예요. 실제 사주·운세 풀이나 심리 진단이 아니에요.</p>
      <h2>정보의 정확성과 책임 범위</h2>
      <p>테스트 결과의 정확성이나 실제로 일어날 일을 보장하지 않아요. 중요한 결정은 이용자 본인의 판단으로 내려 주세요. 운영자는 관련 법령이 허용하는 범위에서 결과를 근거로 내린 결정에 대한 책임을 지지 않아요.</p>
    </article>
  );
}
