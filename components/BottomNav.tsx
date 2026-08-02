"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "ホーム" },
  { href: "/checklist", label: "リスト" },
  { href: "/accessories", label: "周辺機器" },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 backdrop-blur"
      aria-label="メインナビ"
    >
      <ul className="mx-auto flex max-w-lg">
        {LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <li key={link.href} className="flex-1">
              <Link
                href={link.href}
                className={`flex flex-col items-center px-2 py-3 text-xs font-medium ${
                  active ? "text-teal-800" : "text-slate-500"
                }`}
              >
                <span
                  className={`mb-1 h-1 w-6 rounded-full ${
                    active ? "bg-teal-700" : "bg-transparent"
                  }`}
                  aria-hidden
                />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
