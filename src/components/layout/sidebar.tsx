"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Users,
  ImageIcon,
  Copy,
  Palette,
  Zap,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    name: "Generate",
    href: "/",
    icon: Sparkles,
    description: "AI content generation",
  },
  {
    name: "Posts",
    href: "/posts",
    icon: FileText,
    description: "Manage scheduled posts",
  },
  {
    name: "Accounts",
    href: "/accounts",
    icon: Users,
    description: "Social media connections",
  },
  {
    name: "Library",
    href: "/library",
    icon: ImageIcon,
    description: "Image library",
  },
  {
    name: "Multiply",
    href: "/multiply",
    icon: Copy,
    description: "Repurpose content",
  },
  {
    name: "Branding",
    href: "/branding",
    icon: Palette,
    description: "Brand templates",
  },
  {
    name: "Auto-Pilot",
    href: "/autopilot",
    icon: Zap,
    description: "Automated posting",
  },
  {
    name: "Co-Pilot",
    href: "/copilot",
    icon: MessageSquare,
    description: "AI assistant",
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
    description: "App settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r border-zinc-800 bg-zinc-950 transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-zinc-800 px-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <span className="font-semibold text-white">Social Studio</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-white"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 flex-shrink-0 transition-colors",
                  isActive
                    ? "text-violet-400"
                    : "text-zinc-500 group-hover:text-zinc-300"
                )}
              />
              {!collapsed && (
                <div className="flex flex-col">
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="text-xs text-zinc-500">
                      {item.description}
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-zinc-800 p-3">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-center text-zinc-500 hover:bg-zinc-800 hover:text-white"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 mr-2" />
              <span>Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}

