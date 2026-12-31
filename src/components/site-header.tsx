"use client";

import Image from "next/image";
import { useState } from "react";
import { nav, site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-[#fff5f4] shadow-[0_8px_30px_-18px_rgb(143_26_72/0.5)]">
      <div aria-hidden className="progress absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r from-petal via-pink to-rose" />
      <div className="mx-auto flex h-[4.5rem] max-w-[112rem] items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-3">
          <Image src="/bia/logo.jpg" alt="Ảnh Bầu GenZ" width={790} height={355} loading="eager" className="h-12 w-auto" />
          <span className="hidden border-l border-petal pl-3 font-display font-bold leading-tight text-rose sm:block">
            {site.name}
            <span className="block font-sans text-xs font-medium text-muted">TP.HCM</span>
          </span>
        </a>
        <nav aria-label="Menu chính" className="hidden gap-6 text-[0.9375rem] font-medium lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-right after:scale-x-0 after:rounded-full after:bg-pink after:transition-transform after:duration-300 hover:text-rose hover:after:origin-left hover:after:scale-x-100">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-outline hidden px-4 text-sm xl:inline-flex">
            Zalo: {site.phoneDisplay}
          </a>
          <a href="#dat-lich" data-burst className="btn btn-primary px-4 text-sm">
            Đặt lịch ngay
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="btn btn-outline px-4 text-sm lg:hidden"
          >
            {open ? "Đóng" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Menu di động" hidden={!open} className="border-t border-petal/60 px-5 py-2 lg:hidden">
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 font-medium">
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
