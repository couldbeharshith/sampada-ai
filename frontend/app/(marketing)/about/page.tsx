import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, FileSearch, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <ShieldCheck className="mb-3 size-6 text-primary" />
      <h1 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">About Sampada AI</h1>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
        A workspace for financial research, company screening, and insurance document analysis.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild><Link href="/chat" prefetch={false}>Open chat <ArrowUpRight /></Link></Button>
        <Button variant="outline" asChild><Link href="/dashboard">Market dashboard</Link></Button>
      </div>
      <div className="mt-10 grid gap-y-6 sm:grid-cols-2 sm:gap-x-10">
        <section className="max-w-prose">
          <ChartNoAxesCombined className="mb-3 size-5 text-primary" />
          <h2 className="font-semibold">Market and company research</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Review the sample market dashboard and use chat to screen companies, examine fundamentals, and request charts.</p>
        </section>
        <section className="max-w-prose">
          <FileSearch className="mb-3 size-5 text-primary" />
          <h2 className="font-semibold">Insurance document analysis</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Supply a document link, ask about coverage and exclusions, or use one of the policy prompts to get started.</p>
        </section>
      </div>
    </main>
  );
}
