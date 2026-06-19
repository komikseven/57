"use client"

import Link from "next/link"
import useSWR from "swr"
import { Bookmark } from "lucide-react"
import { proxyImage, type Series } from "@/lib/api"
import { useFavorites } from "@/lib/storage"

async function fetchThumbnailBySlug(slug: string): Promise<string> {
  try {
    const res = await fetch(`/api/scrape-detail?slug=${encodeURIComponent(slug)}`)
    if (!res.ok) return "/manga-placeholder.png"
    const data = await res.json()
    return data.thumbnail || "/manga-placeholder.png"
  } catch {
    return "/manga-placeholder.png"
  }
}

function typeBadgeClass(type?: string): string {
  switch (type?.toLowerCase()) {
    case "manga":   return "badge-type badge-manga"
    case "manhwa":  return "badge-type badge-manhwa"
    case "manhua":  return "badge-type badge-manhua"
    default:        return "badge-type badge-unknown"
  }
}

export function SeriesCard({ series }: { series: Series }) {
  const { data: thumb } = useSWR(
    series.thumbnail ? null : ["series-thumb-slug", series.slug],
    () => fetchThumbnailBySlug(series.slug),
    { revalidateOnFocus: false, revalidateIfStale: false },
  )

  const { isFavorite, toggleFavorite, ready } = useFavorites()
  const resolved = series.thumbnail || thumb
  const isLoading = !resolved
  const bookmarked = ready && isFavorite(series.id)

  function onToggle(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite({
      id: series.id,
      name: series.name,
      slug: series.slug,
      thumbnail: resolved,
      count: series.count,
    })
  }

  return (
    <Link
      href={`/komik/${series.slug}`}
      className="card-soft group flex flex-col overflow-hidden"
    >
      {/* Cover image */}
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        {isLoading ? (
          <div className="skeleton h-full w-full" />
        ) : (
          <>
            <img
              src={proxyImage(resolved) || "/placeholder.svg"}
              alt={series.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            {/* Gradient overlay bawah */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
              style={{
                background: "linear-gradient(to top, rgba(10,8,20,0.80) 0%, transparent 100%)",
              }}
            />
          </>
        )}

        {/* Favourite button — Bookmark icon, warna amber saat aktif */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={bookmarked ? `Hapus ${series.name} dari favorit` : `Simpan ${series.name}`}
          aria-pressed={bookmarked}
          className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-xl transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: bookmarked
              ? "1px solid rgba(245,158,11,0.6)"
              : "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <Bookmark
            className="h-3.5 w-3.5 transition-all duration-200"
            style={{
              fill: bookmarked ? "#FCD34D" : "transparent",
              color: bookmarked ? "#F59E0B" : "rgba(255,255,255,0.9)",
            }}
            strokeWidth={2.2}
          />
        </button>

        {/* Chapter count */}
        <span className="badge-primary absolute right-2 top-2 shadow-sm">
          {series.count} ch
        </span>

        {/* Type badge — bottom left di atas gradient */}
        {series.type && series.type !== "Unknown" && (
          <span className={`${typeBadgeClass(series.type)} absolute bottom-2 left-2`}>
            {series.type}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-2.5 gap-0.5">
        <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-card-foreground transition group-hover:text-primary md:text-sm">
          {series.name}
        </h3>
        {series.status && (
          <span className="text-[10px] text-muted-foreground font-medium">
            {series.status}
          </span>
        )}
      </div>
    </Link>
  )
}
