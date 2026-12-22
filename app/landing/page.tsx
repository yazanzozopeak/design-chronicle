import type { Metadata } from "next"

import { LandingPage } from "@/features/landing/landing-page"

export const metadata: Metadata = {
  title: "ZoZoPeak Studio preview",
  description: "Branded landing page concept for ZoZoPeak Studio, adapted from the Chronicle template.",
}

export default function Page() {
  return <LandingPage />
}
