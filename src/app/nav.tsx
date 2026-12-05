"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/", "홈"],
  ["/how", "사용법"],
  ["/faq", "질문"],
  ["/signup", "신청"],
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="logo">☀️ 하루첫말</Link>
        <nav aria-label="주요 메뉴">
          <ul className="nav-links">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <Link href={href} aria-current={pathname === href ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/signup" className="btn btn-small">먼저 써 보기</Link>
      </div>
    </header>
  );
}
