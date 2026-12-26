import { pageMetadata, siteName } from "@/lib/site";

export const metadata = pageMetadata(`테스트 소개 — ${siteName}`,
  "2027 신년운세 테스트의 12문항으로 8가지 유형을 정하는 방법과 동점 처리 기준, 띠 선택이 결과에 미치는 영향을 알아보세요.", "/about/");

export default function About() {
  return (
    <article className="article">
      <h1>테스트 소개</h1>
      <p>2027년은 정미년, 붉은 양의 해예요. 열두 질문으로 올해의 나를 돌아보고 내년에 필요한 한 가지를 찾아 드려요.</p>
      <h2>결과는 어떻게 나오나요?</h2>
      <p>12문항의 각 보기는 두 유형에 각각 3점과 1점을 더해요. 답을 모두 고르면 8가지 유형 중 가장 높은 점수를 받은 유형을 보여 드려요. 동점이면 주 유형으로 더 많이 고른 쪽을, 횟수도 같으면 먼저 고른 쪽을 선택해요.</p>
      <p>띠는 건너뛰어도 돼요. 선택한 띠는 결과 카드에만 표시되고 점수에는 영향을 주지 않아요.</p>
      <a href="/">2027 신년운세 테스트</a>
    </article>
  );
}
