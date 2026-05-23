"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={cn(
        "rounded-[20px] px-3 py-2 text-sm font-medium transition",
        active ? "bg-[var(--foreground)] text-[var(--surface)]" : "text-[var(--muted)] hover:bg-white/80 hover:text-[var(--foreground)]",
      )}
    >
      {label}
    </Link>
  );
}
