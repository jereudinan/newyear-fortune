import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="site-footer">
      <Disclaimer />
      <nav aria-label="하단 메뉴" className="flex flex-wrap justify-center gap-x-4 sm:gap-x-7">
        <a href="/privacy/">개인정보처리방침</a>
        <a href="/terms/">이용약관</a>
        <a href="/about/">테스트 소개</a>
        <a href="/contact/">문의</a>
      </nav>
    </footer>
  );
}
