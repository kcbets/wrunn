import type { PassVertical } from "@/lib/passes";

export const DEFAULT_COFFEE_PASS_URL =
  "https://www.campusrun.network/c/ninth-cup-coffee-0001-sr5a";

export const PRIVATE_CHEF_DEMO_PASS_URL =
  "https://www.campusrun.network/c/private-chef-demo-0001-mfxn";

const PASS_ENV: Record<PassVertical, string | undefined> = {
  coffee: process.env.NEXT_PUBLIC_COFFEE_PASS_URL,
  cpg: process.env.NEXT_PUBLIC_CPG_PASS_URL,
  festival: process.env.NEXT_PUBLIC_FESTIVAL_PASS_URL,
};

export function getPassUrl(vertical: PassVertical): string | null {
  const value = PASS_ENV[vertical]?.trim();
  if (value) return value;
  if (vertical === "coffee") {
    return (
      process.env.NEXT_PUBLIC_COFFEE_PASS_URL?.trim() || DEFAULT_COFFEE_PASS_URL
    );
  }
  return null;
}

export function getPassQrValue(
  vertical: PassVertical,
  fallbackPath: string,
): string {
  return getPassUrl(vertical) ?? `https://wrunn.com${fallbackPath}`;
}
