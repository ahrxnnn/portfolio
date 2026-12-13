"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A navbar link that turns the accent colour when its route is the current page.
export default function NavLink({ href, label, onClick }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`text-lg font-medium tracking-wide transition-colors ${
        isActive
          ? "text-purple-500 dark:text-purple-400"
          : "text-zinc-700 hover:text-purple-500 dark:text-zinc-100 dark:hover:text-purple-400"
      }`}
    >
      {label}
    </Link>
  );
}
