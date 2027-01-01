"use client";

import { pagePath, trackEvent } from "@/lib/analytics";

export function ChefDemoPassLink({
  href,
  svg,
}: {
  href: string;
  svg: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open the private chef demo pass"
      className="inline-flex h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[6px] bg-white"
      onClick={() =>
        trackEvent("Outbound Link Clicked", {
          destination: "chef_demo_pass",
          page: pagePath(),
        })
      }
    >
      <span
        className="block h-full w-full [&_svg]:block [&_svg]:h-full [&_svg]:w-full"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </a>
  );
}
