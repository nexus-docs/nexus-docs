import { prisma } from "@/lib/db";
import { getAllTiers, getTier } from "@/lib/acl";
import type { TierConfig } from "@/lib/acl";

export async function getResolvedTier(name: string): Promise<TierConfig | null> {
  try {
    const tier = await prisma.tier.findUnique({
      where: { name },
      select: {
        name: true,
        label: true,
        rank: true,
        visibility: true,
        description: true,
        color: true,
      },
    });

    if (tier) {
      return {
        ...tier,
        description: tier.description ?? undefined,
        color: tier.color ?? undefined,
      };
    }
  } catch {
    // Fall back to the in-memory default registry during build/test paths
    // where the database may not be reachable yet.
  }

  return getTier(name) ?? null;
}

export async function getResolvedTierRank(name: string): Promise<number> {
  return (await getResolvedTier(name))?.rank ?? 0;
}

export async function getResolvedTiers(): Promise<TierConfig[]> {
  try {
    const tiers = await prisma.tier.findMany({
      orderBy: { rank: "asc" },
      select: {
        name: true,
        label: true,
        rank: true,
        visibility: true,
        description: true,
        color: true,
      },
    });

    if (tiers.length > 0) {
      return tiers.map((tier) => ({
        ...tier,
        description: tier.description ?? undefined,
        color: tier.color ?? undefined,
      }));
    }
  } catch {
    // Fall back to the in-memory default registry.
  }

  return getAllTiers();
}
