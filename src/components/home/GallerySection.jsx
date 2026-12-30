"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, ZoomIn } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

export default function GallerySection({
  initialGallery = { photos: [], videos: [] },
}) {
  const { t, dir } = useLanguage();
  const galleryConfig = siteConfig.maktab.gallery;
  const rawHighlightCaptions = t("home.gallery.highlights");
  const highlightCaptions = Array.isArray(rawHighlightCaptions)
    ? rawHighlightCaptions
    : [];
  const headingSuffix = t("home.gallery.headingSuffix");

  const dbPhotos = Array.isArray(initialGallery?.photos)
    ? initialGallery.photos
    : [];

  const galleryItems =
    dbPhotos.length >= 4
      ? dbPhotos.slice(0, 7).map((photo, idx) => ({
          id: photo._id || photo.id || `db-${idx}`,
          image: photo.imageUrl || photo.url || photo.src || "/nice_campas.jpg",
          caption:
            photo.title ||
            photo.caption ||
            highlightCaptions[idx % highlightCaptions.length] ||
            t("home.gallery.fallbackCaption"),
        }))
      : galleryConfig.highlights.map((item, idx) => ({
          id: `highlight-${idx}`,
          image: item.image,
          caption: highlightCaptions[idx] || item.caption,
        }));

  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section
      id="gallery"
      dir={dir}
      className="relative py-20 sm:py-24 bg-[#F4ECDB] border-b border-[#13233B]/10 scroll-mt-24"
    >
      <div className="as-container space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-3">
            <span className="as-eyebrow">{t("home.gallery.eyebrow")}</span>
            <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.26]">
              {t("home.gallery.headingPrefix")}{" "}
              <em>{t("home.gallery.headingAccent")}</em>
              {headingSuffix ? ` ${headingSuffix}` : ""}
            </h2>
            <OrnamentalDivider />
          </div>

          <Link
            href={galleryConfig.cta.href}
            className="as-btn-navy self-start sm:self-auto"
          >
            <span>{t("home.gallery.cta")}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="as-mosaic">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`as-tile-${idx} group relative overflow-hidden rounded-[22px] bg-[#081B33] text-start cursor-pointer shadow-sm hover:shadow-[0_24px_50px_-20px_rgba(8,27,51,0.5)] transition-shadow duration-500 ${
                idx === 0 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes={
                  idx === 0
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 640px) 50vw, 25vw"
                }
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#081B33]/82 pointer-events-none" />

              <div className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-[#081B33]/65 border border-[#E6C97F]/40 text-[#E6C97F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4" />
              </div>

              <span className="as-disp absolute inset-x-4 bottom-3.5 z-10 text-base sm:text-[18px] font-semibold text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-400 drop-shadow">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-[100] bg-[#081B33]/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#FBF7EE] border border-[#C79A3E]/45 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label={t("common.close")}
              className="absolute top-3.5 end-3.5 z-10 w-10 h-10 rounded-full bg-[#081B33]/80 text-[#E6C97F] hover:bg-[#C79A3E] hover:text-[#081B33] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-[#081B33]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.caption}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="px-6 py-4 bg-[#FBF7EE] text-center border-t border-[#C79A3E]/25">
              <p className="as-disp text-base sm:text-lg font-bold text-[#13233B]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
