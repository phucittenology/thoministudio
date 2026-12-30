"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BookLink } from "./booking";

// focus: vị trí ngang của gương mặt trong ảnh, để khi tấm ảnh thu hẹp vẫn thấy mặt mẹ bầu.
const panels: { name: string; short?: string; src: string; focus: string; alt: string }[] = [
  { name: "Nàng Thơ", src: "/dich-vu/nang-tho/122363156312208743.jpg", focus: "50%", alt: "Mẹ bầu mặc váy trắng kem, cầm bó hoa hồng phấn" },
  { name: "Áo Dài Hoa Đào", src: "/dich-vu/ao-dai-a-dong/122362642334208743.jpg", focus: "70%", alt: "Mẹ bầu mặc áo dài hồng bên cành hoa đào" },
  { name: "Denim GenZ", src: "/dich-vu/ca-tinh/122363492768208743.jpg", focus: "46%", alt: "Mẹ bầu mặc croptop nâu và quần jeans" },
  { name: "Vest Trắng & Hồng Nhung", short: "Vest Trắng", src: "/dich-vu/ca-tinh/122363514206208743.jpg", focus: "46%", alt: "Mẹ bầu mặc vest trắng, đội mũ cói, cầm hồng nhung" },
];

const INTERVAL = 4000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const strip = useRef<HTMLDivElement>(null);

  // Tự chuyển vòng lặp. Máy bật giảm chuyển động vẫn đổi ảnh, nhưng CSS bỏ hiệu ứng trượt.
  // Đồng hồ đếm lại từ đầu mỗi khi khách tự chọn một tấm (active đổi).
  useEffect(() => {
    if (hovering) return;
    const timer = setInterval(() => {
      const el = strip.current;
      if (!el || document.hidden || el.querySelector(":focus-visible")) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) return;
      setActive((i) => (i + 1) % panels.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [active, hovering]);

  return (
    <section className="bg-rose bg-radial-[at_15%_10%] from-[#cf3a72] to-[#9c1c4e] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-[45fr_55fr] lg:py-14">
      <div>
        <h1 className="font-display text-[2.75rem] font-bold leading-[1.15] tracking-[-0.01em] sm:text-6xl">
          <span className="block">Bầu bí</span>
          <em className="block text-petal">ngọt ngào</em>
          <span className="block whitespace-nowrap">
            &amp; <em className="text-petal">chất riêng</em>
          </span>
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-white/90">
          Lưu giữ thanh xuân của mẹ GenZ tại Thỏ Mini Studio, TP.HCM. Make-up và trang phục đã có studio lo, mẹ chỉ cần
          đến và tỏa sáng.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#dat-lich" className="btn bg-white text-rose-deep hover:bg-petal focus-visible:outline-white">
            Đặt lịch &amp; nhận tư vấn
          </a>
          <a href="#concept" className="py-2 font-semibold underline decoration-petal decoration-2 underline-offset-8 hover:text-petal focus-visible:outline-white">
            Xem 9 concept
          </a>
        </div>
      </div>

      <div
        ref={strip}
        role="group"
        aria-label="Concept nổi bật"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        className="relative flex h-[25rem] overflow-hidden rounded-[2rem] sm:h-[29rem]"
      >
        {panels.map((p, i) => {
          const on = i === active;
          return (
            <div
              key={p.name}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              style={{ animationDelay: `${i * 110}ms` }}
              className={`hero-panel relative min-w-0 basis-0 overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "grow-[5] lg:grow-[3.4]" : "grow"}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                sizes="(min-width: 1024px) 360px, 85vw"
                style={{ objectPosition: `${p.focus} 0%` }}
                className="object-cover"
              />
              <div className={`absolute inset-0 transition-opacity duration-500 ${on ? "bg-linear-to-t from-ink/80 via-transparent via-45% to-transparent" : "bg-linear-to-t from-[#4d0d27]/95 via-[#6d1537]/60 via-50% to-rose-deep/20"}`} />
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Xem concept ${p.name}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="absolute inset-0 cursor-pointer focus-visible:-outline-offset-8 focus-visible:outline-white"
              >
                <span
                  aria-hidden
                  className={`absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-display text-lg font-bold text-white transition-opacity [writing-mode:vertical-rl] lg:text-xl ${on ? "opacity-0" : "opacity-100 delay-200"}`}
                >
                  {p.short ?? p.name}
                </span>
              </button>
              {on && (
                <div className="hero-caption pointer-events-none absolute bottom-0 left-0 w-60 p-5 lg:w-72">
                  <p className="font-display text-2xl font-bold leading-tight">{p.name}</p>
                  <BookLink
                    choice={`Concept ${p.name}`}
                    className="btn pointer-events-auto mt-3 bg-white px-5 text-sm text-rose-deep hover:bg-petal focus-visible:outline-white"
                  >
                    Chọn concept
                  </BookLink>
                </div>
              )}
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
