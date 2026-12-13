"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

type Props = {
  href: string;
  label: string;
  className: string;
  activeClassName: string;
  onClick?: () => void;
};

function CurrentLink({ href, label, className, activeClassName, onClick }: Props) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const active = href === (query ? `${pathname}?${query}` : pathname);

  return (
    <Link
      href={href}
      className={active ? `${className} ${activeClassName}` : className}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}

export function NavLink(props: Props) {
  const fallback = (
    <Link href={props.href} className={props.className} onClick={props.onClick}>
      {props.label}
    </Link>
  );

  // useSearchParams needs a Suspense boundary so static pages can still prerender
  return (
    <Suspense fallback={fallback}>
      <CurrentLink {...props} />
    </Suspense>
  );
}