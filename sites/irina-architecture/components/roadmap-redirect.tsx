"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { sitePath } from "@/lib/site-path";

export function RoadmapRedirect() {
  const router = useRouter();
  const href = sitePath("/bureau/uslugi/roadmap");
  useEffect(() => {
    router.replace(href);
  }, [router, href]);
  return (
    <main id="content" className="inner-page">
      <p className="section"><a href={href}>Дорожная карта проекта</a></p>
    </main>
  );
}
