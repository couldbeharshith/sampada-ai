"use client";

import Link from "next/link";
import { LayoutDashboard, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/global/theme-switcher";

export function ChatHeader({ title }: { title: string }) {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="flex h-13 shrink-0 items-center gap-1.5 px-3 sm:gap-2 sm:px-4">
      <Button type="button" variant="ghost" size="icon" onClick={toggleSidebar} aria-label="Toggle chat history">
        <PanelLeft />
      </Button>
      <span className="min-w-0 flex-1 truncate text-sm font-semibold" title={title}>{title}</span>
      <Button variant="ghost" size="sm" className="max-sm:size-10" asChild>
        <Link href="/dashboard"><LayoutDashboard /><span className="hidden sm:inline">Dashboard</span><span className="sr-only sm:hidden">Dashboard</span></Link>
      </Button>
      <ModeToggle />
    </header>
  );
}
