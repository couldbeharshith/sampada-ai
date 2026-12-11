"use client";

import { ArrowUpRight, BookOpen, Braces, ChartNoAxesCombined, ClipboardList, FileQuestion, ListFilter, Mail, NotebookPen, Scale } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { researchPrompts } from "../lib/research-prompts";

const policyIcons = [BookOpen, FileQuestion, Braces, ClipboardList, Mail, NotebookPen];
const groups = [
  {
    label: "Markets",
    prompts: [
      { title: "Read the Nifty 50", label: "Index trends and market drivers", icon: ChartNoAxesCombined,
        action: "Explain the main drivers of the Nifty 50 using the latest data available to you. Include dates and sources." },
      { title: "Compare two companies", label: "Tata Motors and Mahindra", icon: Scale,
        action: "Compare Tata Motors and Mahindra & Mahindra on revenue growth, margins, and debt. Identify the reporting periods and sources." },
      { title: "Screen for growth", label: "Find Indian companies by fundamentals", icon: ListFilter,
        action: "Help me design a screen for Indian companies with strong revenue growth. Explain the filters and their trade-offs." },
    ],
  },
  {
    label: "Sample policy",
    prompts: researchPrompts.map((prompt, index) => ({ ...prompt, icon: policyIcons[index] })),
  },
];

export function SuggestedActions({ onSelect, disabled }: {
  onSelect: (prompt: string) => void;
  disabled: boolean;
}) {
  return (
    <Tabs defaultValue="Markets" className="mt-5 gap-1.5 sm:mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[0.8125rem] font-semibold">Start with a question</h2>
        <TabsList aria-label="Research topics" className="h-9 sm:h-8">
          {groups.map(({ label }) => <TabsTrigger key={label} value={label} className="text-xs">{label}</TabsTrigger>)}
        </TabsList>
      </div>
      {groups.map(({ label, prompts }) => (
        <TabsContent key={label} value={label}>
          <div className="grid gap-x-3 gap-y-1 sm:grid-cols-3">
            {prompts.map(({ title, label, action, icon: Icon }) => (
              <button key={title} type="button" disabled={disabled} onClick={() => onSelect(action)}
                className="group flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50 sm:items-start">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary sm:mt-0.5">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.8125rem] leading-5 font-semibold">{title}</span>
                  <span className="block text-xs leading-normal text-muted-foreground">{label}</span>
                </span>
                <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground group-hover:text-primary sm:mt-0.5 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100" aria-hidden />
              </button>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
