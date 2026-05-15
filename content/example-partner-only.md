---
title: "Partner-Only Page Example"
summary: "A live example page that demonstrates partner-tier locking and higher-tier inheritance."
access_tier: partner
product: platform
status: published
owner: maintainer
tags: [example, access-control]
nav_order: 7
---

# Partner-Only Page Example

This page demonstrates a higher-tier documentation page.

It uses:

```yaml
access_tier: partner
product: platform
```

Users at partner tier or above can read it. Client-tier and anonymous users see a locked page.

## When to use this pattern

Use partner-only pages for information that should be shared with trusted implementation partners but not with every customer.

Examples include:

- Partner onboarding notes
- Integration playbooks
- Commercial implementation guidance
- Roadmap context for strategic collaborators

Partner-tier users bypass product and extension checks, so a partner can read partner-level content across product areas.
