"use client"

import { Link } from "@tanstack/react-router"

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"
import {
    type LucideIcon,
} from "lucide-react"

import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar"

// Letter icon mapping for collapsed sidebar
const LETTER_ICONS: Record<string, string> = {
  "Projects": "P",
  "Roam": "R",
  "Session": "S",
}

export function NavProjects({
  projects,
}: {
  projects: {
    name: string
    url: string
    icon: LucideIcon
  }[]
}) {
  const { isMobile, state } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarMenu>
        {projects.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton asChild tooltip={item.name}>
              <Link to={item.url}>
                {isCollapsed ? (
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarFallback className="rounded-lg">
                      {LETTER_ICONS[item.name] || item.name[0]}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <item.icon />
                )}
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
