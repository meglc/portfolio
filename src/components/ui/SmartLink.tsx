import Link from "next/link";
import type { ComponentProps } from "react";

type SmartLinkProps = ComponentProps<"a"> & { href: string };

/**
 * A link that picks the right element for its destination:
 * - pages on this site ("/about") use Next.js <Link> for fast navigation
 * - other sites and files (like the resume PDF) open in a new tab
 * - email links ("mailto:") open the visitor's email app
 */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  const isFile = /\.[a-z0-9]+$/i.test(href);
  const isPage = href.startsWith("/") && !isFile;

  if (isPage) {
    return <Link href={href} {...props} />;
  }

  const opensNewTab = !href.startsWith("mailto:");

  return (
    <a
      href={href}
      {...(opensNewTab && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}
