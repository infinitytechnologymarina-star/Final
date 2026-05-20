"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { initialGallery } from "@/lib/mock-data";
import { useVisibleGallery } from "@/store/cms-store";
import type { GalleryCategory } from "@/types";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { Lightbox } from "@/components/gallery/Lightbox";

type CategoryFilter = "all" | GalleryCategory;

const categoryFilters: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "before-after", label: "Before / After" },
  { id: "workshop", label: "Workshop" },
];

export function GalleryPageContent() {
  const gallery = useVisibleGallery();
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const displayGallery = gallery.length > 0 ? gallery : initialGallery;

  const filtered = useMemo(() => {
    if (category === "all") return displayGallery;
    return displayGallery.filter((item) => item.category === category);
  }, [displayGallery, category]);

  const openLightbox = (itemId: string) => {
    const index = displayGallery.findIndex((g) => g.id === itemId);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <>
      <section className="border-b border-slate-200/60 bg-gradient-to-b from-slate-100/80 to-transparent py-16 dark:border-white/10 dark:from-white/5">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Repair Gallery
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            Real transformations and behind-the-scenes precision from our Dubai
            workshop.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categoryFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategory(f.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  category === f.id
                    ? "bg-royal text-white dark:bg-neon-cyan dark:text-obsidian dark:shadow-glow"
                    : "border border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-slate-500">No images yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(item.id)}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white/5 text-left transition-all hover:shadow-lg dark:border-white/10 dark:hover:border-neon-cyan/30 dark:hover:shadow-glow"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-white/5">
                    <GalleryImage
                      id={item.id}
                      src={item.imageUrl}
                      alt={item.title}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <p className="pointer-events-none absolute bottom-0 left-0 right-0 p-4 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightboxIndex !== null && lightboxIndex >= 0 && (
        <Lightbox
          items={displayGallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
