"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { concepts, filters, type Concept } from "@/data/site";
import { BookLink } from "./booking";

const ALL = "Tất cả";

export function ConceptGallery({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<string>(ALL);
  const [active, setActive] = useState<Concept | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = concepts.filter((c) => filter === ALL || c.filter === filter);

  function open(concept: Concept) {
    setActive(concept);
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="relative mx-auto max-w-[88rem] px-5 pb-32 pt-24">
        {children}
        <div role="group" aria-label="Lọc concept" className="mt-10 flex flex-wrap justify-center gap-2.5">
          {[ALL, ...filters].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`btn px-5 text-sm focus-visible:outline-white ${filter === f ? "btn-light" : "border border-white/50 text-white hover:bg-white/15"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="concept-list mt-16 flex flex-wrap justify-center gap-x-8 gap-y-10 lg:gap-x-12 lg:gap-y-14 lg:pb-20">
          {shown.map((c, i) => (
            <li
              key={c.id}
              className={`group/card relative w-full hover:z-20 sm:w-[calc(50%-1rem)] lg:w-[calc((100%-6rem)/3)] ${filter === ALL ? "lg:nth-[3n+2]:top-20" : ""}`}
            >
              <div className="concept-card" style={{ animationDelay: `${i * -0.9}s` }}>
                <article
                  data-tilt
                  className={`concept-frame aspect-[3/4] overflow-clip bg-petal text-white shadow-[0_36px_70px_-24px_rgb(45_5_22/0.85)] ${i % 3 === 1 ? "rounded-[2rem] rounded-t-[13rem]" : "rounded-[2rem]"}`}
                >
                  <div className="pan absolute -inset-y-[7%] inset-x-0">
                    <Image
                      src={c.cover}
                      alt={`Ảnh bầu concept ${c.name}`}
                      fill
                      sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover/card:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-[#3d0a20]/95 via-[#5c1231]/45 via-28% to-transparent to-50%" />
                  <button
                    type="button"
                    onClick={() => open(c)}
                    aria-label={`Xem ${c.photos.length} ảnh concept ${c.name}`}
                    className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:-outline-offset-8 focus-visible:outline-white"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h3 className="font-display text-[2rem] font-bold leading-tight">{c.name}</h3>
                    <div className="concept-more">
                      <p className="overflow-hidden text-[0.9375rem] leading-relaxed text-white/90">
                        <span className="block pt-2">{c.description}</span>
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold underline decoration-petal underline-offset-4">Xem {c.photos.length} ảnh</span>
                      <BookLink choice={`Concept ${c.name}`} className="btn btn-light z-20 shrink-0 px-5 text-sm focus-visible:outline-white">
                        Chọn concept
                      </BookLink>
                    </div>
                  </div>
                </article>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="gallery-title"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[92dvh] w-[min(68rem,94vw)] overflow-y-auto overscroll-contain rounded-[2rem] bg-white text-ink shadow-2xl backdrop:bg-rose-deep/70 backdrop:backdrop-blur-md"
      >
        {active && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-petal bg-white px-5 py-3">
              <h2 id="gallery-title" className="font-display text-xl font-bold sm:text-2xl">
                {active.name}
              </h2>
              <div className="flex gap-2">
                <BookLink
                  choice={`Concept ${active.name}`}
                  onSelect={() => dialog.current?.close()}
                  className="btn btn-primary hidden px-5 text-sm sm:inline-flex"
                >
                  Chọn concept
                </BookLink>
                <button type="button" onClick={() => dialog.current?.close()} className="btn btn-outline px-5 text-sm">
                  Đóng
                </button>
              </div>
            </div>
            <div className="columns-1 gap-4 p-4 sm:columns-2 lg:columns-3">
              {active.photos.map((p, i) => (
                <Image
                  key={p.src}
                  {...p}
                  alt={`Concept ${active.name}, ảnh ${i + 1}`}
                  sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw"
                  style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}
                  className="pop mb-4 h-auto w-full break-inside-avoid rounded-2xl bg-blush"
                />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
