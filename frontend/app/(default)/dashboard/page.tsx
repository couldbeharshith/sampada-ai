import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, MessageSquare } from "lucide-react";
import { MarketOverviewCharts } from "@/components/dashboard/market-overview-charts";
import { MarketNarrative } from "@/components/dashboard/market-narrative";
import { MarketSidebar } from "@/components/dashboard/market-sidebar";
import { LatestUpdates } from "@/components/dashboard/latest-updates";
import { Button } from "@/components/ui/button";

const researchLinks = [
  { label: "Crypto", query: "Summarize the latest developments in the cryptocurrency market." },
  { label: "Earnings", query: "What upcoming earnings should I watch in India?" },
  { label: "Screener", query: "Help me design a screen for Indian companies with strong revenue growth." },
  { label: "Tata Motors Analysis", query: "Tata Motors Analysis" },
  { label: "Nifty 50 Outlook", query: "Nifty 50 Outlook" },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-4 sm:space-y-5">
      <header className="flex flex-wrap items-end justify-between research-desk gap-3">
        <div className="research-engraving" aria-hidden />
        <div className="relative">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-medium opacity-80"><ChartNoAxesCombined className="size-4" /> India markets</div>
          <h1 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">Market overview</h1>
          <p className="mt-1.5 text-xs leading-relaxed opacity-85">Sample snapshot · 29 Nov 2025 (IST) · Market closed</p>
        </div>
        <Button size="sm" asChild className="relative bg-white text-slate-900 hover:bg-slate-100"><Link href="/chat" prefetch={false}><MessageSquare /> Open chat <ArrowUpRight /></Link></Button>
      </header>
      <nav aria-label="Dashboard sections" className="flex flex-wrap gap-x-2 gap-y-0.5 text-[0.8125rem] font-medium">
        {[["Indices", "indices"], ["Research", "research"], ["Market summary", "summary"], ["Latest updates", "updates"], ["Watchlist", "watchlist"]].map(([label, id]) => (
          <a key={id} href={`#${id}`} className="rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2">{label}</a>
        ))}
      </nav>
      <section id="indices" className="scroll-mt-20" aria-label="Market indices"><MarketOverviewCharts /></section>
      <div className="grid min-w-0 gap-7 xl:gap-10 xl:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
        <div className="min-w-0 space-y-8">
          <section id="research" className="scroll-mt-20">
            <h2 className="text-base font-semibold">Research the market</h2>
            <p className="mt-1 text-sm text-muted-foreground">Choose a topic to open an editable chat draft.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {researchLinks.map(({ label, query }) => (
                <Button key={label} size="sm" variant="secondary" asChild>
                  <Link href={`/chat?${new URLSearchParams({ q: query })}`} prefetch={false}>{label} <ArrowUpRight /></Link>
                </Button>
              ))}
            </div>
          </section>
          <section id="summary" className="scroll-mt-20"><MarketNarrative /></section>
          <section id="updates" className="scroll-mt-20"><LatestUpdates /></section>
        </div>
        <MarketSidebar />
      </div>
    </div>
  );
}
