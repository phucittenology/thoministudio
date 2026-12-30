"use client";

import Image from "next/image";
import { useState } from "react";
import { nav, site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-petal/60 bg-[#fff5f4]">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-3">
          <Image src="/bia/logo.jpg" alt="Ảnh Bầu GenZ" width={790} height={355} loading="eager" className="h-12 w-auto" />
          <span className="hidden border-l border-petal pl-3 font-display font-bold leading-tight text-rose sm:block">
            {site.name}
            <span className="block font-sans text-xs font-medium text-muted">TP.HCM</span>
          </span>
        </a>
        <nav aria-label="Menu chính" className="hidden gap-6 text-[0.9375rem] font-medium lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="py-2 hover:text-rose">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-outline hidden px-4 text-sm xl:inline-flex">
            Zalo: {site.phoneDisplay}
          </a>
          <a href="#dat-lich" className="btn btn-primary px-4 text-sm">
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
