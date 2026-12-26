import { pageMetadata, siteName } from "@/lib/site";

export const metadata = pageMetadata(`개인정보처리방침 — ${siteName}`,
  "2027 신년운세 테스트의 개인정보 미수집 방침, 브라우저의 진행 상태 보관과 삭제, 결과 링크에 포함되는 띠 정보를 확인하세요.", "/privacy/");

export default function Privacy() {
  return (
    <article className="article">
      <h1>개인정보처리방침</h1>
      <h2>테스트 진행과 결과</h2>
      <p>이 테스트는 이름, 생년월일, 전화번호 등 개인정보를 수집하지 않아요. 결과는 브라우저에서만 계산하고 답변을 서버로 보내지 않아요.</p>
      <p>새로고침 후 이어서 할 수 있도록 진행 상태만 현재 탭의 세션 저장소에 임시 보관해요. 결과가 나오면 진행 상태를 지워요. 띠를 선택하면 결과 링크에 띠가 포함되며 링크를 받은 사람도 볼 수 있어요.</p>
      <h2>쿠키와 광고</h2>
      <p>현재 쿠키를 사용하지 않아요. 추후 Google AdSense 광고를 도입하면 쿠키 사용과 광고에 관한 안내를 추가할 수 있어요.</p>
      <h2>문의</h2>
      {/* TODO: 운영자 이메일로 교체 */}
      <a href="mailto:hello@example.com">hello@example.com</a>
    </article>
  );
}
