import { Suspense } from "react";
import SetupPageClient from "./page.client";

export default function SetupPage() {
  return (
    <Suspense fallback={null}>
      <SetupPageClient />
    </Suspense>
  );
}
