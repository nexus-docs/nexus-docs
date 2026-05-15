"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

function NavLink({
  href,
  exact,
  children,
}: {
  href: string;
  exact?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = exact
    ? pathname === href
    : pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={cn(
        "text-sm transition-colors",
        isActive
          ? "text-brand-600 font-medium"
          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
      )}
    >
      {children}
    </Link>
  );
}

export function MegaMenu() {
  return (
    <nav className="hidden md:flex items-center gap-5">
      <NavLink href="/docs" exact>
        Docs
      </NavLink>
      <NavLink href="/docs/getting-started">
        Start
      </NavLink>
      <NavLink href="/docs/authoring">
        Authoring
      </NavLink>
      <NavLink href="/docs/rendering">
        Rendering
      </NavLink>
      <NavLink href="/docs/access-control">
        Access
      </NavLink>
      <NavLink href="/docs/integrations">
        Integrations
      </NavLink>
      <NavLink href="/docs/seo">
        SEO
      </NavLink>
      <NavLink href="/docs/operations">
        Operations
      </NavLink>
      <NavLink href="/docs/about">
        About
      </NavLink>
    </nav>
  );
}
