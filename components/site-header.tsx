"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { Search, House, Compass, Bookmark, Clock } from "lucide-react"

const NAV_ITEMS = [
  { label: "Beranda", href: "/",        icon: House,    match: (p: string) => p === "/" },
  { label: "Explore", href: "/genre",   icon: Compass,  match: (p: string) => p.startsWith("/genre") },
  { label: "Favorit", href: "/favorit", icon: Bookmark, match: (p: string) => p.startsWith("/favorit") },
  { label: "History", href: "/history", icon: Clock,    match: (p: string) => p.startsWith("/history") },
]

export function SiteHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const [query, setQuery] = useState("")
  const [focused, setFocused] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-40">
      {/* ── Main bar ── */}
      <div className="header-glass">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 md:gap-5">

          {/* Logo — pakai icon K dari file */}
          <Link href="/" className="shrink-0 flex items-center gap-2.5 group" aria-label="Beranda KOMIKU">
            <div className="relative w-9 h-9 rounded-2xl overflow-hidden shadow-lg ring-1 ring-white/20 transition-all duration-200 group-hover:shadow-primary/30 group-hover:ring-primary/40 group-hover:scale-105">
              <Image
                src="/komiku-icon.jpg"
                alt="KOMIKU"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            {/* Text KOMIKU — tetap font biasa seperti sekarang */}
            <span
              className="hidden sm:block text-base font-black tracking-tight text-foreground transition-colors group-hover:text-primary"
              style={{ letterSpacing: "-0.04em", fontWeight: 900 }}
            >
              KOMIKU
            </span>
          </Link>

          {/* Search bar */}
          <form onSubmit={onSubmit} className="relative flex-1 max-w-xl">
            <Search
              className={`pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 transition-colors ${
                focused ? "text-primary" : "text-muted-foreground"
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Cari manga, manhwa, manhua…"
              aria-label="Cari komik"
              className="search-input w-full py-2 pl-9 pr-4 text-sm"
            />
          </form>

          {/* Search button */}
          <button
            type="button"
            onClick={onSubmit}
            aria-label="Cari"
            className="btn-primary shrink-0 flex items-center gap-1.5 py-2 px-3.5 md:px-4"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline text-xs font-semibold">Cari</span>
          </button>
        </div>
      </div>

      {/* ── Desktop nav bar ── */}
      <nav
        className="hidden md:block border-b border-border"
        style={{
          background: "rgba(240,238,248,0.60)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
        aria-label="Menu utama"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-0.5 overflow-x-auto px-4">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname)
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-sm font-medium transition-all duration-150
                  ${active
                    ? "nav-link-active"
                    : "text-muted-foreground hover:text-foreground hover:bg-primary/5 rounded-md"
                  }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
