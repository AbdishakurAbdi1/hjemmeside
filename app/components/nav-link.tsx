"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/** Menylenke som får terrakotta tekst og understrek når siden er aktiv. */
export default function NavLink({ href, children, className = "" }: NavLinkProps) {
  const aktiv = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={aktiv ? "page" : undefined}
      className={`py-1 border-b-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-terracotta-text dark:hover:text-terracotta-dark focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2 ${
        aktiv
          ? "border-terracotta-text dark:border-terracotta-dark text-terracotta-text dark:text-terracotta-dark"
          : "border-transparent text-ink dark:text-ink-dark"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
