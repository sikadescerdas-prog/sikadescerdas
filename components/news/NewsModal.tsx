
// components/news/NewsModal.tsx

"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  X,
  CalendarDays,
  MapPin,
  Images,
  User,
  Globe,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import type { News } from "@/modules/news/types/news.types";

interface Props {
  open: boolean;
  news: News;
  onClose: () => void;
}

export default function NewsModal({ open, news, onClose }: Props) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  function getPlatformIcon(platform: string | null) {
    switch (platform) {
      case "facebook":
        return <FaFacebookF />;
      case "instagram":
        return <FaInstagram />;
      case "tiktok":
        return <FaTiktok />;
      case "youtube":
        return <FaYoutube />;
      case "x":
        return <FaXTwitter />;
      default:
        return <Globe size={15} />;
    }
  }

  const formatDate = new Date(
    news.content_date || news.created_at
  ).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm md:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-4 top-4 z-20 rounded-full bg-black/50 p-2 text-white backdrop-blur transition hover:bg-black/70"
        >
          <X size={19} />
        </button>

        {/* Thumbnail */}
        {news.thumbnail_url && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
            <Image
              src={news.thumbnail_url}
              alt={news.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="p-5 md:p-6">
          {/* Category */}
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
            {news.category}
          </span>

          {/* Title */}
          <h1 className="mt-3 text-xl font-extrabold leading-snug text-slate-900 md:text-2xl">
            {news.title}
          </h1>

          {/* Info */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} />
              {formatDate}
            </span>

            {news.content_location && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {news.content_location}
                </span>
              </>
            )}

            <span>•</span>

            <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
              <User size={13} />
              Admin Desa
            </span>
          </div>

          {/* Social Links */}
          {news.news_links && news.news_links.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              {news.news_links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka ${link.platform}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-emerald-600 hover:text-white"
                >
                  {getPlatformIcon(link.platform)}
                </a>
              ))}
            </div>
          )}

          {/* Excerpt */}
          {news.excerpt && (
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {news.excerpt}
            </p>
          )}

          {/* Documentation */}
          {news.news_images && news.news_images.length > 0 && (
            <section className="mt-6 border-t border-slate-100 pt-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                <Images size={18} />
                Dokumentasi
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {news.news_images.map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-square overflow-hidden rounded-xl"
                  >
                    <Image
                      src={image.image_url}
                      alt="Dokumentasi"
                      fill
                      className="object-cover transition duration-500 hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Content */}
          {news.content && (
            <div className="mt-6 border-t border-slate-100 pt-4 whitespace-pre-line text-sm leading-7 text-slate-700">
              {news.content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
