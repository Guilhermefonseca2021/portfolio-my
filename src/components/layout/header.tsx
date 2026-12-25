"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/ui/brand-mark";

const NAV = [
  { name: "Tecnologias", href: "/#tecnologias" },
  { name: "Projetos", href: "/#projetos" },
  { name: "Contato", href: "/#contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href.startsWith("/#") ? pathname === "/" : pathname === href;

  return (
    <header className="sticky z-50 top-0 w-full border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-blur]:bg-background/90 transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Fonsecae.dev — início">
          <BrandMark className="h-8 w-8" />
          <span className="font-mono text-lg font-bold tracking-tight">
            fonsecae<span className="text-primary">.dev</span>
          </span>
        </Link>

        <nav className="ml-10 flex items-center gap-8 lg:static lg:ml-auto lg:gap-8 hidden lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="h-8 w-8 p-0"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {open && (
          <div className="absolute inset-x-0 top-full lg:hidden">
            <div className="border-b border-border bg-background/95 p-6 backdrop-blur-md">
              <div className="flex flex-col gap-4">
                {NAV.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
