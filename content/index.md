---
title: "Nexus Docs"
summary: "A file-based documentation portal with Markdown, MDX, access control, search, and admin workflows."
access_tier: public
product: platform
status: published
owner: maintainer
tags: [overview, documentation]
nav_order: 0
---

# Nexus Docs

Nexus Docs is a self-hosted documentation system. Content lives in Markdown or MDX files, metadata lives in frontmatter, and the application turns those files into browsable pages, navigation, search records, access-controlled views, and SEO metadata.

The project documents itself through the same rendering path used by product documentation:

- Markdown files are stored under `content/`
- Frontmatter describes page metadata, ordering, status, and access rules
- The app builds the sidebar from file paths and frontmatter
- MDX components render callouts, protected sections, embeds, grids, and interactive blocks
- Search and access control use the same document metadata

## Start here

- [Getting started](/docs/getting-started) explains how to run the app and add the first page.
- [Authoring docs](/docs/authoring) explains content layout and authoring rules.
- [Navigation model](/docs/authoring/navigation) explains how files become menus.
- [Rendering model](/docs/rendering) explains how Markdown and MDX become the final page.
- [Access control](/docs/access-control) explains public, client, partner, and admin visibility.
- [GitLab automatic integration](/docs/integrations/gitlab) explains webhook-triggered content refresh.
- [Access Grant API](/docs/integrations/access-api) explains how external systems grant user access.
- [Modern SEO ready](/docs/seo) explains metadata, clean URLs, OpenGraph, JSON-LD, and sitemap behavior.
- [Operations](/docs/operations) covers validation, indexing, and content maintenance.

<Admonition type="info" title="Old starter content archived">
The previous starter documentation was moved out of the rendered content tree to `docs/archive/initial-content-2026-05-15/`.
</Admonition>
