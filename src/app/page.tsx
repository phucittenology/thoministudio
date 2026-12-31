import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { BookingForm, BookingProvider, BookLink } from "@/components/booking";
import { ConceptGallery } from "@/components/concept-gallery";
import { Bloom, Blossom, Branch, BunnyRope, PeekingBunny, Sparkle, Swash } from "@/components/decor";
import { Effects } from "@/components/effects";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { concepts, nav, packages, services, site } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

const lace = (color: string) => ({ "--lace": color }) as CSSProperties;

// Ảnh đơn cho hai dải ảnh chạy. Đây là ảnh trang trí, đều có sẵn trong bộ sưu tập concept.
const reels = [
  ["nang-tho/122363156312208743", "ca-tinh/122363514152208743", "ao-dai-a-dong/122362642328208743", "ca-tinh/122363492714208743", "nang-tho/122363156258208743", "ca-tinh/122363493056208743", "ca-tinh/122363514266208743"],
  ["ao-dai-a-dong/122362642340208743", "ca-tinh/122363492990208743", "nang-tho/122363156360208743", "ca-tinh/122363514206208743", "ca-tinh/122363492930208743", "nang-tho/122363156408208743", "ca-tinh/122363492882208743"],
];

// Biểu tượng theo đúng thứ tự của services trong data/site.ts.
const icons = [
  <path key="chat" d="M6 9h36v24H22l-9 8v-8H6ZM24 27s-7-4-7-8a3.500 3.500 0 0 1 7-1 3.500 3.500 0 0 1 7 1c0 4-7 8-7 8Z" />,
  <path key="makeup" d="M9 42V26h12v16ZM11 26V13l8-6v19M31 42V24M27 24h8M28 24c-3-7 0-13 3-17 3 4 6 10 3 17" />,
  <path key="dress" d="M17 5v8l3 6L8 42c10 3 22 3 32 0L28 19l3-6V5M17 12c4 4 10 4 14 0M20 19h8M20 26l-4 17M28 26l4 17" />,
  <path key="camera" d="M5 14h9l4-6h12l4 6h9v26H5ZM24 18a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17ZM37 19h2" />,
];

function Heading({ children, text, light = false }: { children: ReactNode; text: string; light?: boolean }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <h2 className="text-balance font-display text-4xl font-bold leading-[1.2] tracking-[-0.01em] sm:text-[3.5rem]">{children}</h2>
      <p className={`mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed ${light ? "text-white/90" : "text-muted"}`}>{text}</p>
    </div>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return (
    <em className="relative inline-block text-rose">
      {children}
      <Swash />
    </em>
  );
}

function Ribbon({ back = false, className }: { back?: boolean; className: string }) {
  return (
    <div className={`absolute -inset-x-8 overflow-clip py-3 ${className}`}>
      <div className={`marquee ${back ? "marquee-back" : ""}`} style={{ "--speed": "60s" } as CSSProperties}>
        {[0, 1, 2, 3].flatMap((n) =>
          concepts.map((c) => (
            <span key={`${n}-${c.id}`} className="flex items-center whitespace-nowrap font-display text-xl font-bold italic sm:text-2xl">
              {c.name}
              <Blossom className="mx-6 size-7 text-[#f3a9c3]" />
            </span>
          )),
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <BookingProvider>
      <Effects />
      <SiteHeader />
      <main id="top" className="overflow-x-clip">
        <Hero />

        <div aria-hidden className="marquee-area relative z-10 -mt-10 h-28">
          <Ribbon back className="top-5 rotate-2 bg-petal text-rose-deep" />
          <Ribbon className="top-5 -rotate-2 bg-white text-rose shadow-[0_14px_34px_-12px_rgb(143_26_72/0.5)]" />
        </div>

        <section id="concept" className="silk relative -mt-14 text-white">
          <Bloom still className="parallax absolute -left-80 top-1/4 hidden w-[60rem] opacity-60 lg:block" />
          <Bloom still className="parallax absolute -right-96 bottom-0 hidden w-[60rem] opacity-60 lg:block" />
          <Sparkle className="left-[14%] top-48 size-8 text-petal" />
          <Sparkle className="right-[16%] top-36 size-9 text-white" delay="0.8s" />
          <Sparkle className="right-[8%] top-80 size-6 text-petal" delay="1.7s" />
          <ConceptGallery>
            <Heading light text="Từ nàng thơ dịu dàng, áo dài truyền thống đến denim cá tính. Bấm vào ảnh để xem trọn bộ.">
              Chọn <em className="shimmer pr-2">concept bầu</em> hợp với mẹ
            </Heading>
          </ConceptGallery>
        </section>

        <section id="dich-vu" className="steps relative bg-blush">
          <div className="lace top-0" style={lace("var(--color-rose-deep)")} />
          <Blossom soft className="parallax absolute max-lg:hidden -left-16 bottom-10 size-56 text-petal" />
          <Blossom soft className="parallax absolute max-lg:hidden -right-20 top-24 size-72 text-petal/70" />
          <div className="relative mx-auto max-w-6xl px-5 pb-32 pt-28">
            <Heading text="Từ khâu lên ý tưởng đến trang điểm, trang phục và chụp ảnh đều có studio lo cùng mẹ.">
              Mẹ bầu <Accent>không cần chuẩn bị gì</Accent>
            </Heading>
            <div className="relative mt-14 lg:mt-24">
              <BunnyRope className="absolute inset-x-0 top-0 z-10 hidden w-full lg:block" />
              <ol className="grid gap-x-6 gap-y-14 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:pt-[5.5rem]">
                {services.map((s, i) => (
                  <li key={s.title} className={i % 2 ? "lg:pt-[4.25rem]" : ""}>
                    <div className="reveal h-full" style={{ "--from-r": i % 2 ? "6deg" : "-6deg" } as CSSProperties}>
                      <div data-tilt className="h-full rounded-[2rem] bg-white px-6 pb-8 pt-16 text-center shadow-soft">
                        <div className="absolute -top-8 left-1/2 grid size-24 -translate-x-1/2 -translate-y-2 place-items-center">
                          <span aria-hidden className="flower-spin absolute inset-0 rounded-[38%_62%_55%_45%/48%_42%_58%_52%] bg-linear-to-br from-pink to-rose-deep shadow-soft" />
                          <svg aria-hidden viewBox="0 0 48 48" className="relative size-11 fill-none stroke-white stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">
                            {icons[i]}
                          </svg>
                        </div>
                        <h3 className="font-display text-2xl font-bold">
                          <span className="text-pink">{i + 1}.</span> {s.title}
                        </h3>
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="silk relative text-white">
          <div className="lace top-0" style={lace("var(--color-blush)")} />
          <Sparkle className="left-[12%] top-28 size-8 text-petal" />
          <Sparkle className="right-[14%] top-40 size-6 text-white" delay="1.2s" />
          <div className="px-5 pt-28">
            <Heading light text="Vài khoảnh khắc trong các bộ ảnh của studio. Mỗi mẹ một thần thái, không ai giống ai.">
              Lên hình là <em className="shimmer pr-2">tỏa sáng</em>
            </Heading>
          </div>
          <div aria-hidden className="marquee-area mt-14 -rotate-2 space-y-6 pb-36">
            {reels.map((reel, row) => (
              <div key={row} className={`marquee ${row ? "marquee-back" : ""}`} style={{ "--speed": row ? "58s" : "48s" } as CSSProperties}>
                {[...reel, ...reel, ...reel, ...reel].map((src, i) => (
                  <div key={i} className="pr-5">
                    <div className={`relative h-72 w-52 overflow-clip border-[6px] border-white bg-petal shadow-[0_24px_40px_-18px_rgb(45_5_22/0.8)] transition-[scale,rotate] duration-500 hover:z-10 hover:scale-105 hover:rotate-2 sm:h-88 sm:w-64 ${i % 2 ? "rounded-3xl" : "rounded-3xl rounded-t-[8rem]"}`}>
                      <Image src={`/dich-vu/${src}.jpg`} alt="" fill sizes="256px" className="object-cover object-top" />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="goi-chup" className="relative bg-white">
          <div className="lace top-0" style={lace("var(--color-rose-deep)")} />
          <Branch className="parallax absolute -right-10 top-24 hidden w-80 -scale-x-100 lg:block" />
          <div className="relative mx-auto max-w-6xl px-5 pb-28 pt-28">
            <Heading text="Giá và quyền lợi dưới đây là mức tham khảo của bản demo. Mẹ nhắn Zalo để nhận báo giá chính xác.">
              Gói phù hợp cho <Accent>buổi chụp của mẹ</Accent>
            </Heading>
            <div className="mt-28 grid items-center gap-8 lg:grid-cols-[1fr_1.12fr_1fr]">
              {packages.map((p, i) => (
                <div
                  key={p.name}
                  className={`reveal relative ${p.featured ? "max-lg:mt-20" : ""}`}
                  style={{ "--from-x": ["-6rem", "0", "6rem"][i], "--from-r": ["-5deg", "0deg", "5deg"][i] } as CSSProperties}
                >
                  {p.featured && <PeekingBunny className="absolute bottom-full left-1/2 z-10 -mb-2.5 w-32 -translate-x-1/2" />}
                  <div className={p.featured ? "glow-ring relative isolate rounded-[2.25rem]" : ""}>
                    <article
                      data-tilt
                      className={`flex flex-col rounded-[2.25rem] p-8 ${p.featured ? "silk py-12 text-white shadow-[0_40px_80px_-28px_rgb(143_26_72/0.9)] sm:px-10" : "border border-petal bg-linear-to-b from-white to-blush shadow-soft"}`}
                    >
                      <h3 className="font-display text-[1.7rem] font-bold leading-tight">{p.name}</h3>
                      <p className={`mt-2 text-[0.9375rem] ${p.featured ? "text-white/90" : "text-muted"}`}>{p.note}</p>
                      <p className={`mt-6 whitespace-nowrap font-display text-[2.6rem] font-bold leading-none ${p.featured ? "text-white" : "text-rose"}`}>
                        {p.price} <span className={`font-sans text-sm font-medium ${p.featured ? "text-white/90" : "text-muted"}`}>/ gói</span>
                      </p>
                      <ul className="mb-9 mt-7 flex-1 space-y-3.5 text-[0.9375rem]">
                        {p.items.map((item) => (
                          <li key={item} className="flex gap-3">
                            <Blossom className={`mt-0.5 size-5 shrink-0 ${p.featured ? "text-petal" : "text-[#f08bb0]"}`} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <BookLink choice={p.name} className={`btn min-h-12 w-full ${p.featured ? "btn-light focus-visible:outline-white" : "btn-outline"}`}>
                        Đặt gói này
                      </BookLink>
                    </article>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="danh-gia" className="relative bg-blush">
          <div className="lace top-0" style={lace("#fff")} />
          <Blossom soft className="parallax absolute max-lg:hidden -left-20 top-40 size-72 text-petal/80" />
          <div className="relative mx-auto max-w-6xl px-5 pb-32 pt-28">
            <Heading text="Mẹ có thể đọc đánh giá và xem thêm ảnh mới trên các trang chính thức của studio.">
              Trải nghiệm thực tế tại <Accent>{site.name}</Accent>
            </Heading>
            <div className="mt-16 grid gap-10 md:grid-cols-2">
              {[
                { href: site.maps, title: "Đánh giá trên Google Maps", text: "Nhận xét của khách đã đến studio, kèm vị trí và chỉ đường.", cta: "Đọc đánh giá", img: "/dich-vu/ca-tinh/122363492714208743.jpg", alt: "Mẹ bầu cười tươi, cầm đôi giày em bé" },
                { href: site.facebook, title: "Facebook Ảnh Bầu GenZ", text: "Các bộ ảnh mới và bình luận của mẹ bầu trên trang của studio.", cta: "Xem Facebook", img: "/dich-vu/nang-tho/122363156360208743.jpg", alt: "Mẹ bầu mặc váy trắng, mỉm cười" },
              ].map((r, i) => (
                <div key={r.href} className="reveal" style={{ "--from-x": i ? "7rem" : "-7rem", "--from-r": i ? "5deg" : "-5deg" } as CSSProperties}>
                  <article data-tilt className={`group rounded-[2rem] bg-white p-3.5 pb-8 shadow-[0_30px_60px_-28px_rgb(143_26_72/0.55)] ${i ? "md:rotate-1" : "md:-rotate-1"}`}>
                    <div className="relative aspect-[5/4] overflow-clip rounded-3xl">
                      <Image src={r.img} alt={r.alt} fill sizes="(min-width: 768px) 540px, 90vw" className="object-cover object-[50%_12%] transition-transform duration-[1.2s] group-hover:scale-105" />
                    </div>
                    <div className="px-4 pt-6 sm:px-6">
                      <h3 className="font-display text-2xl font-bold">{r.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
                      <a href={r.href} {...external} className="btn btn-primary mt-6">{r.cta}</a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="dat-lich" className="silk relative overflow-clip text-white">
          <div className="lace top-0" style={lace("var(--color-blush)")} />
          <Bloom still className="absolute -left-72 top-10 w-[56rem] opacity-70" />
          <Sparkle className="left-[40%] top-32 size-8 text-white" />
          <Sparkle className="bottom-24 left-[10%] size-6 text-petal" delay="0.9s" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-24 px-5 pb-28 pt-32 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pt-44">
            <div className="reveal" style={{ "--from-x": "-5rem", "--from-y": "0" } as CSSProperties}>
              <h2 className="font-display text-4xl font-bold leading-[1.2] sm:text-[3.5rem]">
                Ghé <em className="shimmer pr-2">{site.name}</em> nhé mẹ ơi!
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/95">
                Nhiều mẹ chọn chụp vào khoảng tuần 28 đến 34, khi bụng đã tròn rõ mà vẫn dễ di chuyển. Mẹ để lại thông
                tin hoặc nhắn Zalo để studio tư vấn lịch.
              </p>
              <ul className="mt-9 space-y-3.5">
                {[
                  { href: site.zalo, title: "Hotline / Zalo", text: site.phoneDisplay },
                  { href: site.facebook, title: "Facebook", text: "fb.com/AnhBauGenz" },
                  { href: site.maps, title: "Studio tại TP.HCM", text: "Xem đường đi trên Google Maps" },
                ].map((c) => (
                  <li key={c.title}>
                    <a href={c.href} {...external} className="group flex items-center gap-4 rounded-2xl bg-white px-5 py-4 text-ink transition-transform duration-300 hover:translate-x-3 focus-visible:outline-white">
                      <Blossom className="size-9 shrink-0 text-[#f3a9c3] transition-transform duration-700 group-hover:rotate-180" />
                      <span>
                        <strong className="block text-sm">{c.title}</strong>
                        <span className="font-medium text-rose">{c.text}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <PeekingBunny className="absolute bottom-full right-10 z-10 -mb-2.5 w-32" />
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      <footer data-petals className="relative overflow-clip bg-ink pb-24 text-white sm:pb-0">
        <div className="lace top-0" style={lace("var(--color-rose-deep)")} />
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8 px-5 pb-12 pt-24">
          <div>
            <p className="font-display text-5xl font-bold italic leading-tight sm:text-7xl">
              <span className="shimmer pr-2">{site.name}</span>
            </p>
            <p className="mt-3 text-white/80">{site.tagline}, make-up và trang phục tại TP.HCM</p>
          </div>
          <nav aria-label="Menu chân trang" className="flex flex-wrap gap-x-6 gap-y-2 text-sm sm:pr-32">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="py-1 hover:text-petal">{n.label}</a>
            ))}
            <a href={`tel:${site.phone}`} className="py-1 hover:text-petal">Gọi {site.phoneDisplay}</a>
          </nav>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-30">
        <span aria-hidden className="ping-ring absolute inset-0 rounded-full bg-[#0062df]/50" />
        <a href={site.zalo} {...external} className="btn bg-[#0062df] px-5 text-white shadow-lg hover:bg-[#0052bb]">
          Chat Zalo
        </a>
      </div>
    </BookingProvider>
  );
}
