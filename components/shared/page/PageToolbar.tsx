
// components/shared/page/PageToolbar.tsx

"use client";

import { useSwipe } from "@/shared/hooks/useSwipe";
import {
  RotateCcw,
  BookOpen,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";

interface FilterItem {
  value: string;
  label: string;
  icon?: LucideIcon;
}

interface Props {
  title: string;
  filters: FilterItem[];
  activeFilter: string;
  search: string;
  onFilterChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
  onReset?: () => void;
  onAdd?: () => void;
}

export default function PageToolbar({
  title,
  filters,
  activeFilter,
  search,
  onFilterChange,
  onReset,
}: Props) {
  const swipeRef =
    useSwipe(1.2) as React.RefObject<HTMLDivElement | null>;

  const handleReset = () => {
    onReset?.();
  };

  return (
    <>
      {/* TOOLBAR */}
      <div className="sticky top-0 z-30 py-2">
        <div className="border border-gray-200/70 bg-white/80 p-3 shadow-sm backdrop-blur-md">

          <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">

            {/* LEFT TITLE */}
            <div className="flex min-w-0 items-center gap-3">

              {/* ICON */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-green-400 via-emerald-500 to-green-600 text-white shadow-lg shadow-green-200 md:h-12 md:w-12 md:rounded-2xl">
                <BookOpen size={22} strokeWidth={2.2} />

                <div className="absolute -right-3 -top-3 h-9 w-9 rounded-full bg-white/20" />
              </div>

              {/* TITLE + DESCRIPTION */}
              <div className="min-w-0">
                <h2 className="text-sm font-bold tracking-tight text-gray-900 md:text-base">
                  {title}
                </h2>

                <p className="mt-0.5 text-[10px] text-gray-500 md:text-xs">
                  List artikel dan berita {title.toLowerCase()}
                </p>
              </div>

              {/* BUTTON PERPUSNAS */}
              <a
                href="https://www.perpusnas.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi Perpustakaan Nasional"
                title="Kunjungi Perpustakaan Nasional"
                className="
                  ml-auto inline-flex h-8 shrink-0 items-center gap-1
                  rounded-lg border border-green-200
                  bg-green-50 px-2
                  text-[10px] font-semibold text-green-700
                  transition-all
                  hover:border-green-300
                  hover:bg-green-100
                  hover:shadow-sm
                  md:ml-2 md:h-9 md:gap-1.5
                  md:rounded-xl md:px-3 md:text-xs
                "
              >
                <BookOpen size={14} />
                <span>Perpusnas</span>
                <ExternalLink size={11} />
              </a>
            </div>

            {/* RIGHT AREA */}
            <div className="flex min-w-0 items-center justify-between gap-2 md:flex-1 md:justify-end md:gap-3">

              {/* CATEGORY */}
              <div className="flex min-w-0 flex-1 items-center md:flex-initial">
                <span className="mr-2 hidden text-[10px] font-semibold uppercase tracking-wider text-gray-400 lg:block">
                  Category
                </span>

                <div
                  ref={swipeRef}
                  className="
                    flex min-w-0 items-center gap-1.5
                    overflow-x-auto scrollbar-hide
                    cursor-grab active:cursor-grabbing
                    select-none touch-pan-x
                  "
                >
                  {filters.map((filter) => {
                    const active = activeFilter === filter.value;
                    const Icon = filter.icon;

                    return (
                      <button
                        key={filter.value}
                        type="button"
                        onClick={() => onFilterChange(filter.value)}
                        className={`flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-all ${
                          active
                            ? "bg-green-50 text-green-600 shadow-sm"
                            : "text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        {Icon && <Icon size={15} />}

                        <span>{filter.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTION */}
              <div className="flex shrink-0 items-center gap-2 border-l border-gray-200 pl-2 md:pl-3">

                {/* RESET SEARCH */}
                {search && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset pencarian"
                    className="
                      flex h-9 w-9 items-center justify-center
                      rounded-xl border border-green-600
                      text-green-600 transition
                      hover:bg-green-50
                    "
                  >
                    <RotateCcw size={16} />
                  </button>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
