"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { concepts, filters, type Concept } from "@/data/site";
import { BookLink } from "./booking";

const ALL = "Tất cả";

export function ConceptGallery() {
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
      <div role="group" aria-label="Lọc concept" className="mt-8 flex flex-wrap justify-center gap-2.5">
        {[ALL, ...filters].map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`btn px-5 text-sm ${filter === f ? "btn-primary" : "btn-outline"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <li key={c.id} className="flex flex-col overflow-hidden rounded-3xl border border-petal/70 bg-white shadow-soft">
            <button
              type="button"
              onClick={() => open(c)}
              aria-label={`Xem ảnh concept ${c.name}`}
              className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden focus-visible:-outline-offset-4"
            >
              <Image
                src={c.cover}
                alt={`Ảnh bầu concept ${c.name}`}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-rose">
                Xem {c.photos.length} ảnh
              </span>
            </button>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-bold">{c.name}</h3>
              <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{c.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-petal/60 pt-4">
                <span className="text-sm font-medium text-rose">{c.outfit}</span>
                <BookLink choice={`Concept ${c.name}`} className="btn btn-outline shrink-0 px-4 text-sm">
                  Chọn concept
                </BookLink>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="gallery-title"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[92dvh] w-[min(68rem,94vw)] overflow-y-auto overscroll-contain rounded-3xl bg-white text-ink backdrop:bg-ink/75"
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
                  className="mb-4 h-auto w-full break-inside-avoid rounded-2xl bg-blush"
                />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
