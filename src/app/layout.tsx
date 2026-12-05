import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Nav from "./nav";

const noto = Noto_Sans_KR({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className={noto.className}>
        <Nav />
        {children}
        <footer className="footer">
          <div className="container">
            <p>© 2026 하루첫말 - 아침확언 알람</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
