import { LucideIcon } from "lucide-react"

export interface HeaderLink {
  href: string
  label: string
  icon?: LucideIcon
  description?: string
}

export interface HeaderConfig {
  brand: {
    title: string
    icon: "shield" | "logo"
  }
  navigationLinks: HeaderLink[]
}

export const headerConfig: HeaderConfig = {
  brand: {
    title: "Sampada AI",
    icon: "shield"
  },
  navigationLinks: [
    { href: "/chat", label: "Chat" },
    { href: "/dashboard", label: "Market dashboard" },
    { href: "/about", label: "About" },
  ],
}
