"use client";

import Link from "next/link";
import { useEffect } from "react";

type RouteRedirectProps = {
  target: string;
  linkLabel: string;
};

export function RouteRedirect({ target, linkLabel }: RouteRedirectProps) {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.httpEquiv = "refresh";
    meta.content = `0;url=${target}`;
    document.head.appendChild(meta);
    window.location.replace(target);
    return () => {
      meta.remove();
    };
  }, [target]);

  return (
    <p className="atlas-prose-hero">
      This page has moved.{" "}
      <Link href={target} className="text-heading underline-offset-4 hover:underline">
        {linkLabel}
      </Link>
    </p>
  );
}