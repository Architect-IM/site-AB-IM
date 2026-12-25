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
      <h1><a href={href}>Дорожная карта проекта</a></h1>
    </main>
  );
}
