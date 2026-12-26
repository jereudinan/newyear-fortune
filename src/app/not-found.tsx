import { siteName } from "@/lib/site";

export const metadata = { title: `페이지를 찾을 수 없어요 | ${siteName}` };

export default function NotFound() {
  return (
    <section className="article text-center">
      <h1>페이지를 찾을 수 없어요</h1>
      <a href="/">2027 신년운세 테스트로 돌아가기</a>
    </section>
  );
}
