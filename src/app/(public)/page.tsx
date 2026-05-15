import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Shield, Zap, Code, GitBranch, SearchCheck } from "lucide-react";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Nexus Docs — Self-hosted Documentation Portal",
  description:
    "A self-hosted documentation system with Markdown, MDX, access control, search, and admin workflows.",
  alternates: {
    canonical: "/",
  },
};

const features = [
  {
    icon: BookOpen,
    title: "File-based Docs",
    description:
      "Write Markdown or MDX under content/ and let the app build routes, metadata, and menus.",
    href: "/docs/authoring",
  },
  {
    icon: Shield,
    title: "Tiered Access",
    description:
      "Gate pages by public, client, partner, and admin tiers with product-level permissions.",
    href: "/docs/access-control",
  },
  {
    icon: Zap,
    title: "MDX Rendering",
    description:
      "Render callouts, protected sections, videos, grids, collapsibles, and code examples.",
    href: "/docs/rendering/components",
  },
  {
    icon: Code,
    title: "Git Workflow",
    description:
      "Trigger content refreshes from GitLab push and merge request events.",
    href: "/docs/integrations/gitlab",
  },
  {
    icon: SearchCheck,
    title: "Modern SEO",
    description:
      "Generate clean URLs, canonical metadata, OpenGraph images, JSON-LD, and sitemaps.",
    href: "/docs/seo",
  },
  {
    icon: GitBranch,
    title: "Open Source",
    description:
      "Self-host the full stack and keep your documentation workflow in git.",
    href: "/docs/getting-started",
  },
];

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <WebSiteJsonLd
        siteUrl={process.env.NEXT_PUBLIC_SITE_URL || "https://docs.example.com"}
        siteName="nexus Docs"
      />

      {/* Hero */}
      <section className="border-b border-[var(--color-border)] bg-gradient-to-b from-brand-50/50 to-[var(--color-surface)] dark:from-brand-950/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Nexus{" "}
            <span className="text-brand-600">Documentation</span>
          </h1>
          <p className="mt-4 text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            A self-hosted documentation portal for teams that need public docs,
            gated docs, search, feedback, and admin workflows in one system.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700 transition-colors"
            >
              Browse Docs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs/about"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-6 py-3 text-sm font-medium hover:bg-[var(--color-surface-secondary)] transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="group rounded-xl border border-[var(--color-border)] p-6 hover:border-brand-400 hover:shadow-sm transition-all"
            >
              <feature.icon className="h-8 w-8 text-brand-600" />
              <h2 className="mt-4 text-lg font-semibold group-hover:text-brand-600 transition-colors">
                {feature.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
