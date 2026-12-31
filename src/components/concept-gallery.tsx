"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { concepts, filters, type Concept } from "@/data/site";
import { BookLink } from "./booking";
import { burstAt } from "./effects";

const ALL = "Tất cả";

// Hướng bay của các ảnh bung ra sau thẻ khi rê chuột: trái trên, phải trên, trái dưới, phải dưới.
const prints = [
  "left-0 top-[4%] group-hover/card:-translate-x-[72%] group-hover/card:-rotate-[14deg]",
  "right-0 top-[2%] group-hover/card:translate-x-[72%] group-hover/card:rotate-[12deg]",
  "bottom-[4%] left-0 group-hover/card:-translate-x-[60%] group-hover/card:rotate-[9deg]",
  "bottom-[6%] right-0 group-hover/card:translate-x-[62%] group-hover/card:-rotate-[10deg]",
];

/**
 * Xếp mọi thẻ thành một chồng ở giữa hàng đầu, rồi cho nổ tung về đúng chỗ khi khách cuộn tới.
 * Chỉ dùng cho lưới nhiều cột; điện thoại dùng hiệu ứng lật thẻ trong CSS.
 */
function useExplode(filter: string) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul || !matchMedia("(min-width: 40rem) and (prefers-reduced-motion: no-preference)").matches) return;

    const items = [...ul.children] as HTMLElement[];
    const deckX = ul.clientWidth / 2;
    const deckY = items[0].offsetTop - ul.offsetTop + items[0].offsetHeight / 2;
    const flights = items.map((li, i) => {
      const dx = deckX - (li.offsetLeft - ul.offsetLeft + li.offsetWidth / 2);
      const dy = deckY - (li.offsetTop - ul.offsetTop + li.offsetHeight / 2);
      const tilt = (i - (items.length - 1) / 2) * 7;
      const at = `translate(${dx}px, ${dy}px)`;
      const flight = li.animate(
        [
          { transform: `${at} rotate(${tilt}deg) scale(0.72)`, easing: "ease-in" },
          { transform: `${at} rotate(${-tilt * 0.6}deg) scale(0.5)`, offset: 0.2, easing: "cubic-bezier(0.16, 1.25, 0.3, 1)" },
          { transform: "none" },
        ],
        { duration: 1500, delay: i * 35, fill: "backwards" },
      );
      flight.pause();
      return flight;
    });

    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        flights.forEach((f) => f.play());
        for (const [wait, shift] of [[300, 0], [400, -0.22], [480, 0.22]]) {
          timers.push(
            setTimeout(() => {
              const r = ul.getBoundingClientRect();
              burstAt(r.left + r.width * (0.5 + shift), r.top + deckY, 70);
            }, wait),
          );
        }
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    observer.observe(ul);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      flights.forEach((f) => f.cancel());
    };
  }, [filter]);

  return list;
}

export function ConceptGallery({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<string>(ALL);
  const [active, setActive] = useState<Concept | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useExplode(filter);
  const shown = concepts.filter((c) => filter === ALL || c.filter === filter);

  function open(concept: Concept) {
    setActive(concept);
    dialog.current?.showModal();
  }

  return (
    <>
      {/* Nền đổi theo concept đang rê chuột. Ảnh tải ở cỡ rất nhỏ vì sẽ được làm mờ. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="sticky top-0 h-svh">
          <div className="relative size-full overflow-clip">
            {concepts.map((c) => (
              <Image
                key={c.id}
                src={c.cover}
                alt=""
                fill
                sizes="64px"
                className={`scale-125 object-cover blur-xl transition-opacity duration-700 ${hovered === c.id ? "opacity-30" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      </div>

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

        {/* key: dựng lại danh sách khi đổi bộ lọc để các thẻ nổ tung lần nữa. */}
        <ul ref={list} key={filter} className="concept-list mt-16 flex flex-wrap justify-center gap-x-8 gap-y-10 lg:gap-x-12 lg:gap-y-14 lg:pb-20">
          {shown.map((c, i) => (
            <li
              key={c.id}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(c.id)}
              onPointerLeave={() => setHovered(null)}
              className={`group/card relative w-full hover:z-20 sm:w-[calc(50%-1rem)] lg:w-[calc((100%-6rem)/3)] ${filter === ALL ? "lg:nth-[3n+2]:top-20" : ""}`}
            >
              <div className="concept-card" style={{ animationDelay: `${i * -0.9}s` }}>
                <div aria-hidden className="pointer-events-none absolute inset-0 hidden [@media(hover:hover)]:lg:block">
                  {c.photos
                    .filter((p) => p.src !== c.cover)
                    .slice(0, prints.length)
                    .map((p, n) => (
                      <div
                        key={p.src}
                        style={{ transitionDelay: `${n * 45}ms` }}
                        className={`absolute aspect-[3/4] w-[46%] scale-75 overflow-clip rounded-2xl border-[6px] border-white bg-petal opacity-0 shadow-[0_24px_44px_-14px_rgb(45_5_22/0.8)] transition-[translate,rotate,scale,opacity] duration-600 ease-[cubic-bezier(0.2,1.5,0.4,1)] group-hover/card:scale-100 group-hover/card:opacity-100 ${prints[n]}`}
                      >
                        <Image src={p.src} alt="" fill sizes="220px" className="object-cover object-top" />
                      </div>
                    ))}
                </div>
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
