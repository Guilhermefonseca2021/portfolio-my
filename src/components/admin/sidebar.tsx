"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Layout,
  FileText,
  Sliders,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";
import { BrandMark } from "@/components/ui/brand-mark";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { name: "Dashboard", href: "/admin/dashboard", icon: Layout },
  { name: "Projetos", href: "/admin/projects", icon: FileText },
  { name: "Configurações", href: "/admin/settings", icon: Sliders },
] as const;

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  async function handleLogout() {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside
      className={`sticky top-0 z-40 flex h-screen shrink-0 flex-col border-r border-border bg-card transition-[width] duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="flex items-center justify-between h-14 px-4">
        {!collapsed && (
          <span className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <span className="font-mono text-base font-bold tracking-tight">
              fonsecae<span className="text-primary">.dev</span>
            </span>
          </span>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Alternar sidebar"
          className="h-8 w-8 p-0"
        >
          <ChevronLeft className={`h-4 w-4 ${collapsed ? "rotate-180" : ""}`} />
        </Button>
      </div>

      <nav className="mt-4 flex-1 space-y-1 px-2">
        {NAV.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
            )}
          >
            <item.icon className="h-5 w-5" />
            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>

      <div className="mt-auto border-t border-border p-4">
        <Button
          onClick={handleLogout}
          variant="destructive"
          className="w-full text-sm"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Sair</span>}
        </Button>
      </div>
    </aside>
  );
}


