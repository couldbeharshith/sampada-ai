"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Info, LayoutDashboard, LoaderCircle, Plus, ShieldCheck } from "lucide-react";
import { useConversationsContext } from "../../hooks/conversations-context";
import { SidebarHistory } from "./sidebar-history";
import { Button } from "@/components/ui/button";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, useSidebar } from "@/components/ui/sidebar";

export function AppSidebar() {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const { createConversation } = useConversationsContext();
  const [creating, setCreating] = useState(false);

  async function startChat() {
    setCreating(true);
    try {
      const conversation = await createConversation();
      if (!conversation) return;
      setOpenMobile(false);
      router.push(`/chat/${conversation.id}`);
    } finally {
      setCreating(false);
    }
  }

  return (
    <Sidebar variant="inset" className="[&_[data-slot=sidebar-inner]]:rounded-xl">
      <SidebarHeader className="gap-3 px-3 pt-3 pb-2">
        <Link href="/dashboard" className="flex items-center gap-2.5 rounded-lg" onClick={() => setOpenMobile(false)}>
          <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground"><ShieldCheck className="size-4" /></span>
          <span className="font-display text-lg tracking-tight">{process.env.NEXT_PUBLIC_APP_NAME || "Sampada AI"}</span>
        </Link>
        <Button type="button" size="sm" className="justify-start max-md:h-10" disabled={creating} onClick={startChat}>
          {creating ? <LoaderCircle className="animate-spin" /> : <Plus />} New chat
        </Button>
      </SidebarHeader>
      <SidebarContent><SidebarHistory /></SidebarContent>
      <SidebarFooter className="gap-0.5 px-2 pt-4 pb-2">
        <Button variant="ghost" className="justify-start text-muted-foreground" asChild>
          <Link href="/dashboard" onClick={() => setOpenMobile(false)}><LayoutDashboard /> Market dashboard</Link>
        </Button>
        <Button variant="ghost" className="justify-start text-muted-foreground" asChild>
          <Link href="/about" onClick={() => setOpenMobile(false)}><Info /> About Sampada AI</Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
