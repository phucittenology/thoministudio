"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { concepts } from "@/data/site";
import { BookLink } from "./booking";
import { Bloom, Branch, Sparkle } from "./decor";

// Các concept xoay vòng ở đầu trang, theo id trong data/site.ts. Cần đúng 5 mục.
const slides = [
  { id: "ao-dai", focus: "72% 0%" },
  { id: "nang-tho", src: "/dich-vu/nang-tho/122363156312208743.jpg", focus: "50% 0%" },
  { id: "denim", focus: "50% 0%" },
  { id: "linh-vat-de", focus: "50% 20%" },
  { id: "vest-trang", focus: "50% 0%" },
].map((s) => {
  const concept = concepts.find((c) => c.id === s.id);
  if (!concept) throw new Error(`Không tìm thấy concept "${s.id}"`);
  return { ...concept, cover: s.src ?? concept.cover, focus: s.focus };
});

// Vị trí theo khoảng cách tới tấm đang mở: giữa, phải, phải xa, trái xa, trái.
const positions = [
  "z-30",
  "z-20 translate-x-[52%] rotate-[7deg] scale-[0.82]",
  "z-10 translate-x-[76%] rotate-[13deg] scale-[0.66]",
  "z-10 -translate-x-[76%] -rotate-[13deg] scale-[0.66]",
  "z-20 -translate-x-[52%] -rotate-[7deg] scale-[0.82]",
];

const INTERVAL = 4000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const move = (step: number) => setActive((i) => (i + step + slides.length) % slides.length);

  // Tự xoay vòng. Đồng hồ đếm lại từ đầu mỗi khi khách tự chọn một tấm (active đổi).
  useEffect(() => {
    if (hovering) return;
    const timer = setInterval(() => {
      const el = stage.current;
      if (!el || document.hidden || el.querySelector(":focus-visible")) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) return;
      setActive((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [active, hovering]);

  return (
    <section data-petals data-parallax className="hero silk relative isolate overflow-clip text-white">
      <Branch className="absolute -left-24 -top-16 w-52 opacity-80 sm:w-64 lg:-left-20 lg:-top-20 lg:w-72" />
      <Branch className="absolute -right-10 -top-10 hidden w-80 -scale-x-100 opacity-70 lg:block" />
      <Sparkle className="left-[44%] top-[14%] size-7 text-white" />
      <Sparkle className="left-[8%] top-[58%] size-5 text-petal" delay="1.1s" />
      <Sparkle className="right-[6%] top-[62%] size-8 text-petal" delay="0.6s" />
      <Sparkle className="bottom-[16%] left-[38%] size-6 text-white" delay="1.9s" />
      <div className="relative mx-auto grid max-w-[112rem] items-center gap-12 px-5 pb-28 pt-24 sm:pt-28 lg:min-h-[min(66rem,calc(100svh-4.5rem))] lg:grid-cols-[40fr_60fr] lg:gap-0 lg:pb-24 lg:pt-8">
        <div className="relative z-40">
          <h1 className="font-display text-[3.1rem] font-bold leading-[1.14] tracking-[-0.02em] sm:text-7xl lg:text-[clamp(3.1rem,5vw,6rem)]">
            <span className="rise block whitespace-nowrap">Chụp ảnh bầu</span>
            <span className="rise block" style={{ animationDelay: "0.15s" }}>
              <em className="shimmer pr-2">ngọt ngào</em>
            </span>
            <span className="rise block whitespace-nowrap" style={{ animationDelay: "0.3s" }}>
              &amp; <em className="shimmer pr-2">chất riêng</em>
            </span>
          </h1>
          <p className="rise mt-6 max-w-md text-lg lg:max-w-[min(28rem,30vw)] 2xl:max-w-lg 2xl:text-xl leading-relaxed text-white/95" style={{ animationDelay: "0.45s" }}>
            Lưu giữ thanh xuân của mẹ GenZ tại Thỏ Mini Studio, TP.HCM. Make-up và trang phục đã có studio lo, mẹ chỉ
            cần đến và tỏa sáng.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "0.6s" }}>
            <a href="#dat-lich" data-burst className="btn btn-light min-h-14 px-8 text-base focus-visible:outline-white">
              Đặt lịch &amp; nhận tư vấn
            </a>
            <a
              href="#concept"
              className="py-2 font-semibold underline decoration-petal decoration-2 underline-offset-8 transition-[text-underline-offset] hover:text-petal hover:underline-offset-4 focus-visible:outline-white"
            >
              Xem {concepts.length} concept
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-1/2 w-[calc(var(--card)*2.7)] -translate-x-1/2 -translate-y-1/2">
            <div className="drift" style={{ "--depth": "-26px" } as CSSProperties}>
              <Bloom className="relative" />
            </div>
          </div>
        <div
          ref={stage}
          role="group"
          aria-label="Concept nổi bật"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
          }}
          className="hero-stage touch-pan-y"
        >
          <div className="hero-tilt grid justify-items-center">
          {slides.map((s, i) => {
            const on = i === active;
            return (
              <article
                key={s.id}
                data-active={on}
                className={`hero-card relative col-start-1 row-start-1 w-(--card) rounded-[1.75rem] bg-white p-2.5 text-ink transition-[translate,rotate,scale,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${positions[(i - active + slides.length) % slides.length]} ${on ? "shadow-[0_36px_70px_-16px_rgb(45_5_22/0.75)]" : "shadow-[0_16px_36px_-12px_rgb(45_5_22/0.6)]"}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush">
                  <Image
                    src={s.cover}
                    alt={`Ảnh bầu concept ${s.name}`}
                    fill
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes="(min-width: 1024px) 30vw, 340px"
                    style={{ objectPosition: s.focus }}
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 bg-rose-deep/25 transition-opacity duration-700 ${on ? "opacity-0" : ""}`} />
                </div>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`Xem concept ${s.name}`}
                  onClick={() => setActive(i)}
                  className={`absolute inset-0 rounded-3xl focus-visible:outline-white ${on ? "" : "cursor-pointer"}`}
                />
                <div className={`px-2 pb-1.5 pt-3 transition-opacity duration-500 ${on ? "" : "opacity-0"}`}>
                  <p className="truncate font-display text-xl font-bold xl:text-2xl">{s.name}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <p className="text-sm text-muted">{s.outfit}</p>
                    <BookLink
                      choice={`Concept ${s.name}`}
                      className={`btn btn-primary relative shrink-0 px-4 text-sm ${on ? "" : "invisible"}`}
                    >
                      Chọn
                    </BookLink>
                  </div>
                </div>
              </article>
            );
          })}
          </div>
          <div aria-hidden className="mt-6 flex justify-center gap-2">
            {slides.map((s, i) => (
              <span key={s.id} className={`h-1.5 overflow-clip rounded-full bg-white/35 transition-[width] duration-500 ${i === active ? "w-12" : "w-1.5"}`}>
                {i === active && (
                  <span
                    className={`block h-full rounded-full bg-white ${hovering ? "" : "dot-fill"}`}
                    style={{ "--interval": `${INTERVAL}ms` } as CSSProperties}
                  />
                )}
              </span>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
