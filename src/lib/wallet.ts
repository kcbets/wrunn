import type { PassVertical } from "@/lib/passes";

const PASS_ENV: Record<PassVertical, string | undefined> = {
  coffee: process.env.NEXT_PUBLIC_COFFEE_PASS_URL,
  cpg: process.env.NEXT_PUBLIC_CPG_PASS_URL,
  festival: process.env.NEXT_PUBLIC_FESTIVAL_PASS_URL,
};

export function getPassUrl(vertical: PassVertical): string | null {
  const value = PASS_ENV[vertical]?.trim();
  return value ? value : null;
}

export function getPassQrValue(
  vertical: PassVertical,
  fallbackPath: string,
): string {
  return getPassUrl(vertical) ?? `https://wrunn.com${fallbackPath}`;
}
