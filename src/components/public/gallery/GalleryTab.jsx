"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ExternalLink,
  Clock,
  Camera,
  Video,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getVideoPlaybackInfo } from "@/components/public/gallery/galleryMediaUtils";

export default function GalleryTab({
  initialGallery = { photos: [], videos: [] },
}) {
  const { t, dir, formatNumber } = useLanguage();
  const [activeTab, setActiveTab] = useState("all"); // all | photos | videos
  const [selectedTag, setSelectedTag] = useState("all");
  const photos = useMemo(
    () => (Array.isArray(initialGallery?.photos) ? initialGallery.photos : []),
    [initialGallery],
  );
  const videos = useMemo(
    () => (Array.isArray(initialGallery?.videos) ? initialGallery.videos : []),
    [initialGallery],
  );
  const loading = false;
  const error = false;

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const g = {
    home: t("menu.home"),
    title: t("pages.gallery.title"),
    subtitle: t("pages.gallery.subtitle"),
    tabs: {
      all: t("pages.gallery.tabs.all"),
      photos: t("pages.gallery.tabs.photos"),
      videos: t("pages.gallery.tabs.videos"),
    },
    allTags: t("pages.gallery.allTags"),
    viewPhoto: t("pages.gallery.viewPhoto"),
    watchVideo: t("pages.gallery.watchVideo"),
    emptyTitle: t("pages.gallery.emptyTitle"),
    emptySubtitle: t("pages.gallery.emptySubtitle"),
    errorText: t("pages.gallery.errorText"),
    close: t("pages.gallery.close"),
    openExternal: t("pages.gallery.openExternal"),
    unsupportedEmbed: t("pages.gallery.unsupportedEmbed"),
  };

  const photoTags = useMemo(() => {
    const tags = new Set();
    photos.forEach((p) => {
      if (p.tag) tags.add(p.tag);
    });
    return Array.from(tags);
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (selectedTag === "all") return photos;
    return photos.filter((p) => p.tag === selectedTag);
  }, [photos, selectedTag]);

  const combinedItems = useMemo(() => {
    const photoItems = filteredPhotos.map((p, idx) => ({
      ...p,
      mediaKind: "photo",
      photoIndex: idx,
      sortTime: p.createdAt ? new Date(p.createdAt).getTime() : 0,
    }));
    const videoItems = videos.map((v) => ({
      ...v,
      mediaKind: "video",
      sortTime: v.createdAt ? new Date(v.createdAt).getTime() : 0,
    }));
    return [...photoItems, ...videoItems].sort(
      (a, b) => b.sortTime - a.sortTime,
    );
  }, [filteredPhotos, videos]);

  const handleNextPhoto = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredPhotos.length,
    );
  }, [filteredPhotos.length]);

  const handlePrevPhoto = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null && !activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setActiveVideo(null);
      } else if (lightboxIndex !== null) {
        if (e.key === "ArrowRight") handleNextPhoto();
        if (e.key === "ArrowLeft") handlePrevPhoto();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, activeVideo, handleNextPhoto, handlePrevPhoto]);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const activeVideoInfo = activeVideo
    ? getVideoPlaybackInfo(activeVideo.url, activeVideo.platform)
    : null;

  const isAllActive = activeTab === "all" && selectedTag === "all";
  const isPhotosActive = activeTab === "photos" && selectedTag === "all";
  const isVideosActive = activeTab === "videos";

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      {/* 1. Hero Section (as-pagehero style) */}
      <section className="as-pagehero as-light text-white py-14 sm:py-20 lg:py-24">
        <div className="as-container relative z-10 flex flex-col items-center text-center">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs sm:text-sm text-white/75"
          >
            <Link href="/" className="hover:text-[#E6C97F] transition-colors">
              {g.home}
            </Link>
            <span className="text-[#E6C97F]/60">/</span>
            <span className="font-semibold text-white">{g.title}</span>
          </nav>

          {/* Eyebrow */}
          <p className="as-eyebrow as-eyebrow-center text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C97F] mb-2.5">
            Gallery
          </p>

          {/* Main Display Heading */}
          <h1 className="as-disp as-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            {g.title}
          </h1>

          {/* Islamic 8-Point Star Ornament Divider (exact as-orn SVG) */}
          <div
            className="as-orn as-orn-light my-5 text-[#E6C97F]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 220 24"
              className="w-48 sm:w-56 h-6 mx-auto"
              fill="none"
            >
              <path
                d="M0 12h82M138 12h82"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M90 12l5-5 5 5-5 5z M120 12l5-5 5 5-5 5z"
                fill="currentColor"
              />
              <polygon
                points="110.00,2.00 112.93,4.93 117.07,4.93 117.07,9.07 120.00,12.00 117.07,14.93 117.07,19.07 112.93,19.07 110.00,22.00 107.07,19.07 102.93,19.07 102.93,14.93 100.00,12.00 102.93,9.07 102.93,4.93 107.07,4.93"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx="110" cy="12" r="2.4" fill="currentColor" />
            </svg>
          </div>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            {g.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Gallery Filter & Content Section */}
      <section className="as-container py-10 sm:py-14 lg:py-16">
        {/* Minimalist Horizontal Underline Filter Navigation */}
        <div className="mb-8 sm:mb-10 flex justify-center">
          <div
            className="as-gal-tabs w-full max-w-4xl"
            role="tablist"
            aria-label="Gallery filter"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isAllActive}
              onClick={() => {
                setActiveTab("all");
                setSelectedTag("all");
              }}
              className={`as-gal-tab text-sm sm:text-[15px] ${
                isAllActive ? "is-active" : ""
              }`}
            >
              {g.tabs.all}{" "}
              <span className="text-xs opacity-65">
                ({formatNumber(photos.length + videos.length)})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isPhotosActive}
              onClick={() => {
                setActiveTab("photos");
                setSelectedTag("all");
              }}
              className={`as-gal-tab text-sm sm:text-[15px] ${
                isPhotosActive ? "is-active" : ""
              }`}
            >
              {g.tabs.photos}{" "}
              <span className="text-xs opacity-65">
                ({formatNumber(photos.length)})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isVideosActive}
              onClick={() => {
                setActiveTab("videos");
                setSelectedTag("all");
              }}
              className={`as-gal-tab text-sm sm:text-[15px] ${
                isVideosActive ? "is-active" : ""
              }`}
            >
              {g.tabs.videos}{" "}
              <span className="text-xs opacity-65">
                ({formatNumber(videos.length)})
              </span>
            </button>

            {photoTags.map((tag) => {
              const isTagActive = activeTab === "photos" && selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={isTagActive}
                  onClick={() => {
                    setActiveTab("photos");
                    setSelectedTag(tag);
                  }}
                  className={`as-gal-tab text-sm sm:text-[15px] ${
                    isTagActive ? "is-active" : ""
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Edge-to-Edge Media Grid (as-gal style: 10px mobile/tablet, 12px desktop) */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 lg:gap-3">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] w-full rounded-lg bg-[#F4ECDB] animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-14 px-6 bg-white/85 rounded-xl border border-[#C79A3E]/30 max-w-xl mx-auto">
            <p className="text-sm font-bold text-[#0E2A4A]">{g.errorText}</p>
          </div>
        ) : activeTab === "photos" ? (
          filteredPhotos.length === 0 ? (
            <div className="text-center py-16 px-6 bg-white/80 rounded-xl border border-dashed border-[#C79A3E]/40 max-w-xl mx-auto space-y-2">
              <Camera className="w-10 h-10 text-[#C79A3E] mx-auto opacity-85" />
              <h3 className="as-disp text-base font-bold text-[#13233B]">
                {g.emptyTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#52607A]">
                {g.emptySubtitle}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 lg:gap-3">
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo._id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#081B33] text-start cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C79A3E]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.url}
                    alt={photo.title || "Gallery photo"}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  {/* Fade-in Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-3 sm:p-4">
                    {photo.tag && (
                      <span className="mb-1.5 inline-block w-fit rounded bg-[#E6C97F] px-2 py-0.5 text-[10px] font-bold text-[#081B33]">
                        {photo.tag}
                      </span>
                    )}
                    <h2 className="as-disp text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
                      {photo.title}
                    </h2>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#E6C97F]">
                      <ZoomIn className="w-3.5 h-3.5" />
                      {g.viewPhoto}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )
        ) : activeTab === "videos" ? (
          videos.length === 0 ? (
            <div className="text-center py-16 px-6 bg-white/80 rounded-xl border border-dashed border-[#C79A3E]/40 max-w-xl mx-auto space-y-2">
              <Video className="w-10 h-10 text-[#C79A3E] mx-auto opacity-85" />
              <h3 className="as-disp text-base font-bold text-[#13233B]">
                {g.emptyTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#52607A]">
                {g.emptySubtitle}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 lg:gap-3">
              {videos.map((video) => {
                const info = getVideoPlaybackInfo(video.url, video.platform);
                return (
                  <button
                    key={video._id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="group relative aspect-video w-full overflow-hidden rounded-lg bg-[#081B33] text-start cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C79A3E]"
                  >
                    {info.thumbnailUrl && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={info.thumbnailUrl}
                        alt={video.title || "Video thumbnail"}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#081B33] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E6C97F]">
                        <Play className="h-5 w-5 fill-current ml-0.5" />
                      </div>
                    </div>
                    <span className="absolute top-2.5 left-2.5 rounded bg-[#081B33]/80 border border-[#E6C97F]/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6C97F]">
                      {info.platformLabel}
                    </span>
                    {video.length && (
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-mono text-white">
                        <Clock className="w-3 h-3" />
                        {video.length}
                      </span>
                    )}
                    <div className="absolute bottom-2.5 left-3 right-16">
                      <h2 className="as-disp text-xs sm:text-sm font-semibold text-white line-clamp-1">
                        {video.title}
                      </h2>
                    </div>
                  </button>
                );
              })}
            </div>
          )
        ) : combinedItems.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white/80 rounded-xl border border-dashed border-[#C79A3E]/40 max-w-xl mx-auto space-y-2">
            <Camera className="w-10 h-10 text-[#C79A3E] mx-auto opacity-85" />
            <h3 className="as-disp text-base font-bold text-[#13233B]">
              {g.emptyTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#52607A]">
              {g.emptySubtitle}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 lg:gap-3">
            {combinedItems.map((item) => {
              if (item.mediaKind === "photo") {
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => setLightboxIndex(item.photoIndex)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#081B33] text-start cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C79A3E]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.url}
                      alt={item.title || "Gallery photo"}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-3 sm:p-4">
                      {item.tag && (
                        <span className="mb-1.5 inline-block w-fit rounded bg-[#E6C97F] px-2 py-0.5 text-[10px] font-bold text-[#081B33]">
                          {item.tag}
                        </span>
                      )}
                      <h2 className="as-disp text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
                        {item.title}
                      </h2>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#E6C97F]">
                        <ZoomIn className="w-3.5 h-3.5" />
                        {g.viewPhoto}
                      </span>
                    </div>
                  </button>
                );
              }

              const info = getVideoPlaybackInfo(item.url, item.platform);
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#081B33] text-start cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C79A3E]"
                >
                  {info.thumbnailUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={info.thumbnailUrl}
                      alt={item.title || "Video thumbnail"}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#081B33] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E6C97F]">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute top-2.5 left-2.5 rounded bg-[#081B33]/80 border border-[#E6C97F]/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6C97F]">
                    {info.platformLabel}
                  </span>
                  {item.length && (
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-mono text-white">
                      <Clock className="w-3 h-3" />
                      {item.length}
                    </span>
                  )}
                  <div className="absolute bottom-2.5 left-3 right-14">
                    <h2 className="as-disp text-xs font-semibold text-white line-clamp-1">
                      {item.title}
                    </h2>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Photo Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#081B33]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#050E1B] rounded-xl overflow-hidden shadow-2xl border border-[#E6C97F]/25"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#0B2340] border-b border-[#E6C97F]/20 text-white">
              <div className="flex items-center gap-2 min-w-0">
                {activePhoto.tag && (
                  <span className="px-2.5 py-0.5 rounded bg-[#E6C97F] text-[#081B33] text-[10px] font-bold shrink-0">
                    {activePhoto.tag}
                  </span>
                )}
                <h3 className="as-disp text-xs sm:text-sm font-bold truncate">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={g.close}
                className="p-1.5 rounded-lg text-white/80 hover:text-[#E6C97F] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center min-h-[280px] sm:min-h-[460px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.url}
                alt={activePhoto.title || "Gallery photo preview"}
                className="max-w-full max-h-[78vh] object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#081B33]/80 border border-[#E6C97F]/35 hover:bg-[#E6C97F] hover:text-[#081B33] text-[#E6C97F] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#081B33]/80 border border-[#E6C97F]/35 hover:bg-[#E6C97F] hover:text-[#081B33] text-[#E6C97F] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3 bg-[#0B2340] border-t border-[#E6C97F]/20 text-white flex items-center justify-between text-xs">
              <span className="truncate pr-4 text-white/85">
                {activePhoto.title}
              </span>
              <span className="shrink-0 font-bold text-[#E6C97F]">
                {formatNumber(lightboxIndex + 1)} /{" "}
                {formatNumber(filteredPhotos.length)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && activeVideoInfo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#081B33]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#050E1B] rounded-xl overflow-hidden shadow-2xl border border-[#E6C97F]/25"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#0B2340] border-b border-[#E6C97F]/20 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-2.5 py-0.5 rounded bg-[#E6C97F] text-[#081B33] text-[10px] font-bold uppercase shrink-0">
                  {activeVideoInfo.platformLabel}
                </span>
                <h3 className="as-disp text-xs sm:text-sm font-bold truncate">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={g.close}
                className="p-1.5 rounded-lg text-white/80 hover:text-[#E6C97F] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {activeVideoInfo.kind === "direct" ? (
                <video
                  src={activeVideoInfo.embedUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full"
                />
              ) : activeVideoInfo.kind === "youtube" ||
                activeVideoInfo.kind === "vimeo" ||
                activeVideoInfo.kind === "facebook" ? (
                <iframe
                  src={activeVideoInfo.embedUrl}
                  title={activeVideo.title || "Video player"}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center space-y-3">
                  <p className="text-sm font-semibold text-white/75">
                    {g.unsupportedEmbed}
                  </p>
                  <a
                    href={activeVideoInfo.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E6C97F] text-[#081B33] text-xs font-bold transition-colors hover:brightness-105"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{g.openExternal}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
