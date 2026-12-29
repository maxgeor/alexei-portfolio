"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isPagePath, type PagePath } from "@/lib/pages";

type PageLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "prefetch" | "onNavigate"
> & { href: PagePath };

/**
 * Link between the main pages. Their content is already in the browser (see
 * `PageView`), so changing the URL is enough and no request is needed.
 */
export function PageLink({ href, ...props }: PageLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onNavigate={(event) => {
        // Other routes, such as /works/order, don't render `PageView`.
        if (!isPagePath(pathname)) {
          return;
        }
        event.preventDefault();
        if (href !== pathname) {
          window.history.pushState(null, "", href);
        }
      }}
    />
  );
}
