export function Header() {
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between">
        <a className="brand" href="/#home">
          <span className="seal" aria-hidden="true">福</span> 신년운세
        </a>
        <nav aria-label="주요 메뉴" className="flex gap-4 sm:gap-9">
          <a href="/about/">테스트 소개</a>
          <a href="/#faq">자주 묻는 질문</a>
        </nav>
      </div>
    </header>
  );
}
