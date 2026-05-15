import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Compass,
  Code,
  BookOpen,
  ArrowRight,
  Server,
  Layout,
  GitBranch,
  SearchCheck,
  Users,
} from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://docs.example.com";

export const metadata: Metadata = {
  title: "Documentation — Nexus Docs",
  description: "Learn how to run Nexus Docs, write content, render MDX components, build navigation from files, and configure access-controlled documentation.",
  alternates: {
    canonical: `${siteUrl}/docs`,
  },
};

const sections = [
  {
    title: "Start Here",
    description: "Run the stack, seed the app, add your first page, and understand the operating loop.",
    href: "/docs/getting-started",
    icon: BookOpen,
    categories: [
      { label: "Getting Started", href: "/docs/getting-started", icon: Server },
      { label: "Operations", href: "/docs/operations", icon: Compass },
      { label: "About", href: "/docs/about", icon: Users },
    ],
  },
  {
    title: "Authoring Content",
    description: "Write Markdown or MDX, define frontmatter, and shape navigation through files.",
    href: "/docs/authoring",
    icon: Code,
    categories: [
      { label: "Authoring Docs", href: "/docs/authoring", icon: BookOpen },
      { label: "Frontmatter", href: "/docs/authoring/frontmatter", icon: Code },
      { label: "Navigation Model", href: "/docs/authoring/navigation", icon: Compass },
      { label: "MkDocs Headers", href: "/docs/authoring/headers", icon: BookOpen },
    ],
  },
  {
    title: "Rendering and Access",
    description: "See how document requests become pages, components, locked states, and menus.",
    href: "/docs/rendering",
    icon: Layout,
    categories: [
      { label: "Rendering Model", href: "/docs/rendering", icon: Layout },
      { label: "MDX Components", href: "/docs/rendering/components", icon: Code },
      { label: "Access Control", href: "/docs/access-control", icon: Shield },
    ],
  },
  {
    title: "Automation and SEO",
    description: "Connect GitLab workflows and ship crawlable, shareable, SEO-ready documentation.",
    href: "/docs/integrations",
    icon: GitBranch,
    categories: [
      { label: "Integrations", href: "/docs/integrations", icon: GitBranch },
      { label: "GitLab Automation", href: "/docs/integrations/gitlab", icon: GitBranch },
      { label: "Access Grant API", href: "/docs/integrations/access-api", icon: Shield },
      { label: "Modern SEO Ready", href: "/docs/seo", icon: SearchCheck },
    ],
  },
];

export default function DocsIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Nexus Docs Documentation
        </h1>
        <p className="mt-3 text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
          Learn how the documentation system stores content, builds menus,
          renders MDX, gates pages by access level, syncs with GitLab, and
          ships SEO-ready public docs.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <div
            key={section.href}
            className="rounded-xl border border-[var(--color-border)] overflow-hidden"
          >
            <div className="flex items-center justify-between bg-[var(--color-surface-secondary)] px-6 py-4">
              <div className="flex items-center gap-3">
                <section.icon className="h-5 w-5 text-brand-600" />
                <div>
                  <h2 className="text-lg font-semibold">{section.title}</h2>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {section.description}
                  </p>
                </div>
              </div>
              <Link
                href={section.href}
                className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors flex items-center gap-1"
              >
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 divide-x divide-y divide-[var(--color-border)]">
              {section.categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="flex items-center gap-3 px-5 py-4 hover:bg-[var(--color-surface-secondary)] transition-colors"
                >
                  <cat.icon className="h-4 w-4 text-[var(--color-text-muted)]" />
                  <span className="text-sm font-medium">{cat.label}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/docs/authoring/navigation"
          className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm hover:border-brand-400 transition-colors"
        >
          <BookOpen className="h-4 w-4 text-brand-600" />
          How Menus Are Built
        </Link>
        <Link
          href="/docs/rendering/components"
          className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm hover:border-brand-400 transition-colors"
        >
          MDX Component Examples
        </Link>
        <Link
          href="/docs/seo"
          className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm hover:border-brand-400 transition-colors"
        >
          Modern SEO Ready
        </Link>
        <Link
          href="/docs/about"
          className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm hover:border-brand-400 transition-colors"
        >
          About Nexus Docs
        </Link>
      </div>
    </div>
  );
}
