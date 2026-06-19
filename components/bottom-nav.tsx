"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { House, Compass, Bookmark, Clock } from "lucide-react"
import { useFavorites } from "@/lib/storage"
import type { LucideIcon } from "lucide-react"

const ITEMS: {
  href: string
  label: string
  icon: LucideIcon
  match: (p: string) => boolean
}[] = [
  { href: "/",        label: "Home",    icon: House,    match: (p) => p === "/" },
  { href: "/genre",   label: "Explore", icon: Compass,  match: (p) => p.startsWith("/genre") },
  { href: "/favorit", label: "Favorit", icon: Bookmark, match: (p) => p.startsWith("/favorit") },
  { href: "/history", label: "History", icon: Clock,    match: (p) => p.startsWith("/history") },
]

function isReaderOrDetail(pathname: string): boolean {
  return pathname.startsWith("/komik/")
}

export function BottomNav() {
  const pathname = usePathname()
  const { favorites, ready } = useFavorites()

  if (isReaderOrDetail(pathname)) return null

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-50 bottom-nav-glass md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around">
        {ITEMS.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          const isFavItem = item.href === "/favorit"
          const count = isFavItem && ready ? favorites.length : 0

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 px-2 transition-all duration-200 ${
                  active ? "py-2.5 text-primary" : "py-3.5 text-muted-foreground"
                }`}
              >
                {/* Active indicator dot */}
                {active && (
                  <span
                    className="absolute top-1.5 h-1 w-5 rounded-full"
                    style={{
                      background: "linear-gradient(90deg, var(--primary), #A78BFA)",
                      boxShadow: "0 0 8px var(--primary-glow)",
                    }}
                    aria-hidden="true"
                  />
                )}

                <div className="relative">
                  <Icon
                    className={`h-6 w-6 transition-all duration-200 ${
                      active ? "scale-110 drop-shadow-sm" : "scale-100"
                    }`}
                    strokeWidth={active ? 2.5 : 2}
                  />
                  {/* Favorit badge — amber bukan merah */}
                  {isFavItem && count > 0 && (
                    <span
                      className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                      style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}
                    >
                      {count > 99 ? "99+" : count}
                    </span>
                  )}
                </div>

                {/* Label — slide in saat active */}
                <span
                  className={`text-[10px] font-semibold leading-none transition-all duration-200 ${
                    active
                      ? "max-h-4 translate-y-0 opacity-100"
                      : "max-h-0 translate-y-1 overflow-hidden opacity-0"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
