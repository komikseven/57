import Image from "next/image"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="footer-glass mt-12">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center gap-3 text-center">

          {/* Logo + KOMIKU text */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="KOMIKU">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-md ring-1 ring-white/20 transition-all group-hover:scale-105 group-hover:ring-primary/40">
              <Image
                src="/komiku-icon.jpg"
                alt="KOMIKU"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span
              className="text-lg font-black text-foreground group-hover:text-primary transition-colors"
              style={{ letterSpacing: "-0.04em", fontWeight: 900 }}
            >
              KOMIKU
            </span>
          </Link>

          <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
            Baca manga, manhwa, dan manhua bahasa Indonesia terbaru, gratis, update setiap hari.
          </p>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {[
              { label: "Beranda", href: "/" },
              { label: "Explore", href: "/genre" },
              { label: "Favorit", href: "/favorit" },
              { label: "History", href: "/history" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <p className="mt-1 text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} KOMIKU. Semua konten milik pemegang hak cipta masing-masing.
          </p>
        </div>
      </div>
    </footer>
  )
}
