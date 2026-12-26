import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { homeTitle, homeDescription, pageMetadata } from "@/lib/site";
import "./globals.css";
import "./result.css";

export const metadata = pageMetadata(homeTitle, homeDescription, "/");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body id="home">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
