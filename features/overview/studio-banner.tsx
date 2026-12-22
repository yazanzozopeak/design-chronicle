import Link from "next/link"
import type { ReactNode } from "react"

import { ZoZoPeakMark } from "@/components/chronicle/logo"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function StudioBanner({ arabic = false, actions }: { arabic?: boolean; actions?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-primary/22 bg-card px-5 py-5 shadow-(--surface-shadow-raised) sm:px-7 sm:py-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-primary/13 via-transparent to-chart-2/10" />
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <ZoZoPeakMark className="size-7" />
            <span className="font-semibold tracking-tight" dir="ltr">ZoZoPeak Studio</span>
            <span className="rounded-full border border-primary/25 bg-primary/8 px-2.5 py-0.5 text-xs font-medium text-primary">
              {arabic ? "بيانات تجريبية" : "Sample data"}
            </span>
          </div>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{arabic ? "نظرة على مساحة العمل" : "Workspace overview"}</h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            {arabic ? "معاينة تصميم عربية مبنية على قالب كرونيكل. الأرقام للعرض فقط." : "A clearer view of revenue, activity and accounts. This preview uses fictional data from Chronicle."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href={arabic ? "/" : "/ar"} lang={arabic ? "en" : "ar"} className={cn(buttonVariants({ variant: "ghost" }), "border border-primary/25")}>
            {arabic ? "English dashboard" : "العربية"}
          </Link>
          {actions}
        </div>
      </div>
    </section>
  )
}
