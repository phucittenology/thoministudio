import Image from "next/image";
import type { ReactNode } from "react";
import { BookingForm, BookingProvider, BookLink } from "@/components/booking";
import { ConceptGallery } from "@/components/concept-gallery";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { nav, packages, services, site } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Heading({ children, text }: { children: ReactNode; text: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-balance font-display text-3xl font-bold leading-tight sm:text-[2.75rem]">{children}</h2>
      <p className="mt-4 text-pretty leading-relaxed text-muted">{text}</p>
    </div>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <em className="text-rose">{children}</em>;
}

export default function Home() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main id="top">
        <Hero />

        <section id="concept" className="mx-auto max-w-6xl px-5 py-20">
          <Heading text="Từ nàng thơ dịu dàng, áo dài truyền thống đến denim cá tính. Bấm vào ảnh để xem trọn bộ.">
            Chọn <Accent>concept bầu</Accent> hợp với mẹ
          </Heading>
          <ConceptGallery />
        </section>

        <section id="dich-vu" className="bg-blush">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Heading text="Từ khâu lên ý tưởng đến trang điểm, trang phục và chụp ảnh đều có studio lo cùng mẹ.">
              Mẹ bầu <Accent>không cần chuẩn bị gì</Accent>
            </Heading>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <li key={s.title} className="rounded-3xl bg-white p-6 shadow-soft">
                  <span className="grid size-11 place-items-center rounded-xl bg-petal font-bold text-rose-deep">{i + 1}</span>
                  <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="goi-chup" className="mx-auto max-w-6xl px-5 py-20">
          <Heading text="Giá và quyền lợi dưới đây là mức tham khảo của bản demo. Mẹ nhắn Zalo để nhận báo giá chính xác.">
            Gói phù hợp cho <Accent>buổi chụp của mẹ</Accent>
          </Heading>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <article
                key={p.name}
                className={`flex flex-col rounded-3xl p-7 ${p.featured ? "border-2 border-pink bg-blush shadow-soft" : "border border-petal bg-white"}`}
              >
                <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                <p className="mt-1.5 text-[0.9375rem] text-muted">{p.note}</p>
                <p className="mt-5 font-display text-[2rem] font-bold text-rose">
                  {p.price} <span className="font-sans text-sm font-medium text-muted">/ gói</span>
                </p>
                <ul className="mb-7 mt-5 flex-1 space-y-3 text-[0.9375rem]">
                  {p.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <svg aria-hidden viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 fill-none stroke-rose stroke-2">
                        <path d="m2.5 8.5 3.5 3.5 7.5-8" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <BookLink choice={p.name} className={`btn w-full ${p.featured ? "btn-primary" : "btn-outline"}`}>
                  Đặt gói này
                </BookLink>
              </article>
            ))}
          </div>
        </section>

        <section id="danh-gia" className="bg-blush">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Heading text="Mẹ có thể đọc đánh giá và xem thêm ảnh mới trên các trang chính thức của studio.">
              Trải nghiệm thực tế tại <Accent>{site.name}</Accent>
            </Heading>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {[
                { href: site.maps, title: "Đánh giá trên Google Maps", text: "Nhận xét của khách đã đến studio, kèm vị trí và chỉ đường.", cta: "Đọc đánh giá", img: "/dich-vu/ca-tinh/122363492714208743.jpg", alt: "Mẹ bầu cười tươi, cầm đôi giày em bé" },
                { href: site.facebook, title: "Facebook Ảnh Bầu GenZ", text: "Các bộ ảnh mới và bình luận của mẹ bầu trên trang của studio.", cta: "Xem Facebook", img: "/dich-vu/nang-tho/122363156360208743.jpg", alt: "Mẹ bầu mặc váy trắng, mỉm cười" },
              ].map((r) => (
                <article key={r.href} className="flex overflow-hidden rounded-3xl bg-white shadow-soft">
                  <div className="relative w-2/5 shrink-0">
                    <Image src={r.img} alt={r.alt} fill sizes="(min-width: 768px) 220px, 40vw" className="object-cover object-top" />
                  </div>
                  <div className="p-5 sm:p-7">
                    <h3 className="font-display text-xl font-bold">{r.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{r.text}</p>
                    <a href={r.href} {...external} className="btn btn-outline mt-5 px-5 text-sm">{r.cta}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="dat-lich" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-10 rounded-[2rem] bg-linear-to-br from-blush to-petal/70 p-5 sm:p-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                Ghé <Accent>{site.name}</Accent> nhé mẹ ơi!
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Nhiều mẹ chọn chụp vào khoảng tuần 28 đến 34, khi bụng đã tròn rõ mà vẫn dễ di chuyển. Mẹ để lại thông
                tin hoặc nhắn Zalo để studio tư vấn lịch.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  { href: site.zalo, title: "Hotline / Zalo", text: site.phoneDisplay },
                  { href: site.facebook, title: "Facebook", text: "fb.com/AnhBauGenz" },
                  { href: site.maps, title: "Studio tại TP.HCM", text: "Xem đường đi trên Google Maps" },
                ].map((c) => (
                  <li key={c.title}>
                    <a href={c.href} {...external} className="block rounded-2xl bg-white px-5 py-4 hover:bg-blush">
                      <strong className="block text-sm">{c.title}</strong>
                      <span className="font-medium text-rose">{c.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-24 text-white sm:pb-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-10">
          <div>
            <p className="font-display text-xl font-bold text-petal">{site.name}</p>
            <p className="mt-1 text-sm text-white/80">{site.tagline}, make-up và trang phục tại TP.HCM</p>
          </div>
          <nav aria-label="Menu chân trang" className="flex flex-wrap gap-x-6 gap-y-2 text-sm sm:pr-32">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="py-1 hover:text-petal">{n.label}</a>
            ))}
            <a href={`tel:${site.phone}`} className="py-1 hover:text-petal">Gọi {site.phoneDisplay}</a>
          </nav>
        </div>
      </footer>

      <a href={site.zalo} {...external} className="btn fixed bottom-5 right-5 z-30 bg-[#0062df] px-5 text-white shadow-lg hover:bg-[#0052bb]">
        Chat Zalo
      </a>
    </BookingProvider>
  );
}
