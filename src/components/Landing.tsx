import Image from "next/image";
import { faq } from "@/data/faq";

export function Landing({ start }: { start: () => void }) {
  return (
    <>
      <section className="hero wrap">
        <h1 className="hero-title">
          <span className="year">2027<span aria-hidden="true" className="year-stamp" /></span>{" "}
          신년운세 테스트
        </h1>
        <Image className="sheep hero-art" src="/sheep.webp" width={1536} height={1024}
          alt="매화와 해돋이 앞에서 붉은 목도리를 두른 양" preload />
        <div className="hero-info">
          <p>12문항, 1분. 띠만 고르면 2027년에<br /> 나에게 필요한 한 가지가 나와요.</p>
          <ul className="badges flex items-center">
            {["무료", "가입 없음", "개인정보 입력 없음"].map(text => (
              <li key={text}><span aria-hidden="true">✓</span>{text}</li>
            ))}
          </ul>
          <button type="button" className="primary start" onClick={start}>
            시작하기 <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
      <section className="intro">
        <div className="ornament" aria-hidden="true">✿</div>
        <p>2027년은 정미년, <strong>붉은 양의 해</strong>예요.<br />
          열두 질문으로 올해의 나를 돌아보고<br />
          내년에 필요한 한 가지를 찾아 드려요.</p>
      </section>
      <section className="faq" id="faq">
        <h2>자주 묻는 질문</h2>
        {faq.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
