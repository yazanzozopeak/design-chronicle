import type { Metadata } from "next"

import { workspace } from "@/data/generate"
import { overviewMetrics } from "@/features/overview/metrics"
import { StudioBanner } from "@/features/overview/studio-banner"
import { DATA_NOW } from "@/lib/clock"

export const metadata: Metadata = { title: "نظرة عامة" }

const count = new Intl.NumberFormat("ar")
const money = new Intl.NumberFormat("ar", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const percent = new Intl.NumberFormat("ar", { style: "percent", maximumFractionDigits: 1 })

export default function ArabicOverview() {
  const { mrr, users, accounts, retention, history } = overviewMetrics(workspace(), DATA_NOW)
  const metrics = [
    { label: "الإيراد الشهري المتكرر", value: money.format(mrr.now / 100) },
    { label: "المستخدمون النشطون", value: count.format(users.active) },
    { label: "الحسابات المدفوعة", value: count.format(accounts.paying) },
    { label: "صافي الاحتفاظ بالإيراد", value: percent.format(retention.net) },
  ]
  const ceiling = Math.max(1, ...history.map(({ mrrCents }) => mrrCents))

  return (
    <main dir="rtl" lang="ar" className="flex flex-col gap-5 text-start">
      <StudioBanner arabic />
      <dl className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map(({ label, value }) => (
          <div key={label} className="min-w-0 rounded-2xl border bg-card p-5 shadow-(--surface-shadow)">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-2 text-2xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="rounded-2xl border bg-card p-5 shadow-(--surface-shadow)" aria-labelledby="sample-trend">
        <h2 id="sample-trend" className="text-lg font-semibold">الإيراد عبر ١٢ شهراً</h2>
        <p className="mt-1 text-sm text-muted-foreground">نفس البيانات التجريبية في اللوحة الإنكليزية.</p>
        <ol className="mt-5 grid grid-cols-6 gap-2 sm:grid-cols-12" aria-label="الإيراد الشهري بالدولار">
          {history.map(({ month, mrrCents }, index) => {
            const label = new Intl.DateTimeFormat("ar", { month: "short", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`))
            return (
              <li key={month} className="min-w-0 text-center">
                <div aria-hidden className="flex h-24 items-end justify-center rounded-xl bg-muted/40">
                  <div className={`w-1/2 rounded-t-md ${index === history.length - 1 ? "bg-primary" : "bg-chart-2/55"}`} style={{ height: `${100 * mrrCents / ceiling}%` }} />
                </div>
                <span className="mt-1 block truncate text-xs text-muted-foreground">{label}</span>
                <span className="sr-only">: {money.format(mrrCents / 100)}</span>
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}
