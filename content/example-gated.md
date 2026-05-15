---
title: "Client-Gated Page Example"
summary: "A live example page that demonstrates client-tier locking and request-access behavior."
access_tier: client
product: platform
status: published
owner: maintainer
tags: [example, access-control]
nav_order: 6
---

# Client-Gated Page Example

This page exists to demonstrate page-level access control in the live documentation system.

It uses:

```yaml
access_tier: client
product: platform
```

Because the product is `platform` and no `extensions` list is set, any authenticated user at client tier or above can read the page.

Anonymous users see the locked-content state instead of this body.

## When to use this pattern

Use client-gated pages for documentation that should be available to customers or signed-in users but should not be fully public.

Examples include:

- Customer onboarding guides
- Licensed feature configuration
- Download instructions
- Troubleshooting content that should not be indexed publicly

<Admonition type="tip" title="Use product gating for licensed docs">
For product-specific access, set `product` or `extensions` to the licensed product slug instead of using `platform`.
</Admonition>
