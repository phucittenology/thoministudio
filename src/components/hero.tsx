"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { concepts } from "@/data/site";
import { BookLink } from "./booking";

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
    <section className="relative z-10 overflow-x-clip bg-rose bg-radial-[at_70%_50%] from-[#d64f83] to-[#8a1743] to-75% text-white lg:mb-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-[38fr_62fr] lg:pb-0 lg:pt-10">
        <div className="lg:pb-10">
          <h1 className="font-display text-[2.75rem] font-bold leading-[1.15] tracking-[-0.01em] sm:text-6xl lg:text-[3.25rem] xl:text-[3.5rem]">
            <span className="block whitespace-nowrap">Chụp ảnh bầu</span>
            <em className="block text-petal">ngọt ngào</em>
            <span className="block whitespace-nowrap">
              &amp; <em className="text-petal">chất riêng</em>
            </span>
          </h1>
          <p className="mt-5 max-w-sm leading-relaxed lg:max-w-80 text-white/90">
            Lưu giữ thanh xuân của mẹ GenZ tại Thỏ Mini Studio, TP.HCM. Make-up và trang phục đã có studio lo, mẹ chỉ
            cần đến và tỏa sáng.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#dat-lich" className="btn bg-white text-rose-deep hover:bg-petal focus-visible:outline-white">
              Đặt lịch &amp; nhận tư vấn
            </a>
            <a
              href="#concept"
              className="py-2 font-semibold underline decoration-petal decoration-2 underline-offset-8 hover:text-petal focus-visible:outline-white"
            >
              Xem {concepts.length} concept
            </a>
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
          className="hero-stage grid touch-pan-y justify-items-center lg:-mb-16"
        >
          {slides.map((s, i) => {
            const on = i === active;
            return (
              <article
                key={s.id}
                data-active={on}
                className={`hero-card relative col-start-1 row-start-1 w-64 rounded-3xl bg-white p-2.5 text-ink transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-80 lg:w-72 xl:w-[22rem] ${positions[(i - active + slides.length) % slides.length]} ${on ? "shadow-[0_36px_70px_-16px_rgb(45_5_22/0.75)]" : "shadow-[0_16px_36px_-12px_rgb(45_5_22/0.6)]"}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush">
                  <Image
                    src={s.cover}
                    alt={`Ảnh bầu concept ${s.name}`}
                    fill
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes="(min-width: 1280px) 332px, 300px"
                    style={{ objectPosition: s.focus }}
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 bg-rose-deep/40 transition-opacity duration-700 ${on ? "opacity-0" : ""}`} />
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
      </div>
    </section>
  );
}
