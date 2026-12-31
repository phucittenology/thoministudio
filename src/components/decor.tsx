/** Hình trang trí thuần SVG, đều ẩn với trình đọc màn hình. */

const PETAL = "M0 0C-46-52-44-128 0-160C44-128 46-52 0 0Z";

const rings = [
  { count: 16, size: 100, spin: "bloom-spin", fill: "url(#petal-a)", delay: "0.1s" },
  { count: 14, size: 78, spin: "bloom-spin-back", fill: "url(#petal-b)", delay: "0.3s" },
  { count: 12, size: 56, spin: "bloom-spin", fill: "url(#petal-c)", delay: "0.5s" },
];

/** Bông hoa lớn nhiều lớp, nở ra khi tải trang rồi xoay chậm. still: đứng yên cho nhẹ máy. */
export function Bloom({ className = "", still = false }: { className?: string; still?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none aspect-square ${className}`}>
      <svg className="absolute size-0">
        <defs>
          {[
            ["petal-a", "#f7cfdd", 0.05, 0.34],
            ["petal-b", "#f7cfdd", 0.08, 0.42],
            ["petal-c", "#fdeef3", 0.1, 0.55],
          ].map(([id, color, from, to]) => (
            <linearGradient key={id} id={String(id)} x1="0" y1="1" x2="0" y2="0">
              <stop stopColor={String(color)} stopOpacity={from} />
              <stop offset="1" stopColor={String(color)} stopOpacity={to} />
            </linearGradient>
          ))}
        </defs>
      </svg>
      {rings.map((r) => (
        <div key={r.size} className="absolute inset-0 grid place-items-center">
          <div className="bloom-open" style={{ width: `${r.size}%`, animationDelay: r.delay }}>
            <svg viewBox="-165 -165 330 330" className={`block w-full ${still ? "" : r.spin}`}>
              {Array.from({ length: r.count }, (_, i) => (
                <path
                  key={i}
                  d={PETAL}
                  fill={r.fill}
                  stroke="#fdeef3"
                  strokeOpacity="0.35"
                  strokeWidth="0.7"
                  transform={`rotate(${((i * 360) / r.count).toFixed(2)})`}
                />
              ))}
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}

function BlossomShape({ soft = false }: { soft?: boolean }) {
  return (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M0 0C-17-9-19-32-7-42L0-36L7-42C19-32 17-9 0 0Z" transform={`rotate(${a})`} fill="currentColor" />
      ))}
      {[36, 108, 180, 252, 324].map((a) => (
        <g key={a} transform={`rotate(${a})`} className={soft ? "text-white/70" : "text-rose"}>
          <path d="M0 0V-13" stroke="currentColor" strokeWidth="1.4" />
          <circle cy="-14" r="2.2" fill="currentColor" />
        </g>
      ))}
    </>
  );
}

/** soft: nhị trắng mờ, dùng cho bông lớn làm nền. */
export function Blossom({ className = "", soft }: { className?: string; soft?: boolean }) {
  return (
    <svg aria-hidden viewBox="-45 -45 90 90" className={className}>
      <BlossomShape soft={soft} />
    </svg>
  );
}

const flowers = [
  [58, 62, 0.62, 10],
  [118, 98, 0.86, 40],
  [176, 84, 0.5, 5],
  [204, 150, 0.95, 20],
  [262, 176, 0.6, 50],
  [286, 232, 0.72, 0],
] as const;

/** Cành hoa đào, đung đưa nhẹ. Mặc định mọc từ góc trên bên trái. */
export function Branch({ className = "" }: { className?: string }) {
  return (
    // Đung đưa cả thẻ svg (không phải nhóm bên trong) để GPU xử lý, khỏi vẽ lại từng khung hình.
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 340 300" className="sway block w-full">
        <g fill="none" stroke="#8f1a48" strokeLinecap="round" strokeOpacity="0.6">
          <path d="M-10 20C70 62 130 84 190 136S276 200 300 262" strokeWidth="5" />
          <path d="M96 78C130 60 160 74 190 62M206 150C240 146 262 160 292 150" strokeWidth="3" />
        </g>
        {[[196, 60], [298, 148], [304, 268], [146, 116]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6.5" className="fill-pink" />
        ))}
        {flowers.map(([x, y, s, r], i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} className={i % 2 ? "text-[#f3a9c3]" : "text-petal"}>
            <BlossomShape />
          </g>
        ))}
      </svg>
    </div>
  );
}

function BunnyHead() {
  return (
    <>
      <g className="bunny-ear">
        <path d="M34 62C16 40 14 6 28 3S52 32 50 58Z" fill="#fff" stroke="#f0b3c8" strokeWidth="2" />
        <path d="M35 50C27 34 24 15 30 13S43 34 43 50Z" className="fill-petal" />
      </g>
      <path d="M86 62C104 40 106 6 92 3S68 32 70 58Z" fill="#fff" stroke="#f0b3c8" strokeWidth="2" />
      <path d="M85 50C93 34 96 15 90 13S77 34 77 50Z" className="fill-petal" />
      <ellipse cx="60" cy="82" rx="43" ry="35" fill="#fff" stroke="#f0b3c8" strokeWidth="2" />
      <g className="bunny-eyes fill-ink">
        <ellipse cx="44" cy="80" rx="4" ry="5.2" />
        <ellipse cx="76" cy="80" rx="4" ry="5.2" />
      </g>
      <ellipse cx="33" cy="92" rx="7" ry="4.5" className="fill-petal" />
      <ellipse cx="87" cy="92" rx="7" ry="4.5" className="fill-petal" />
      <path d="M56 89H64L60 93.500Z" className="fill-pink stroke-pink" strokeLinejoin="round" strokeWidth="2" />
      <path d="M60 94C60 100 52 101 51 96M60 94C60 100 68 101 69 96" fill="none" className="stroke-rose" strokeWidth="1.800" strokeLinecap="round" />
      <g transform="translate(84 53) scale(.4)" className="text-[#f08bb0]">
        <BlossomShape />
      </g>
    </>
  );
}

/** Thỏ ló đầu và hai tay lên từ mép trên của một thẻ. */
export function PeekingBunny({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 112" className={`pointer-events-none ${className}`}>
      <g className="bunny-peek">
        <BunnyHead />
      </g>
      <g fill="#fff" stroke="#f0b3c8" strokeWidth="2">
        <rect x="20" y="99" width="22" height="20" rx="10" />
        <rect x="78" y="99" width="22" height="20" rx="10" />
      </g>
    </svg>
  );
}

const ROPE = "M0 30C60 50 90 60 150 60S360 130 450 130S660 60 750 60S960 130 1050 130S1170 110 1200 90";

/** Dây treo các bước dịch vụ. Dây được vẽ dần và thỏ nhảy dọc theo khi cuộn. */
export function BunnyRope({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 150" className={`overflow-visible ${className}`}>
      <path d={ROPE} fill="none" className="stroke-petal" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <path d={ROPE} pathLength="1" fill="none" className="rope-draw stroke-pink" strokeWidth="3.500" strokeLinecap="round" />
      <g className="rope-bunny" style={{ offsetPath: `path("${ROPE}")` }}>
        <g className="bunny-hop">
          <g transform="translate(-39 -84) scale(.65)">
            <ellipse cx="60" cy="118" rx="27" ry="18" fill="#fff" stroke="#f0b3c8" strokeWidth="2" />
            <BunnyHead />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Nét cọ gạch chân dưới chữ nhấn của tiêu đề. */
export function Swash() {
  return (
    <svg aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
      <path d="M4 12C70 2 150 3 296 8C220 8 160 11 110 16" pathLength="1" fill="none" className="swash stroke-[#f3a9c3]" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Sparkle({ className = "", delay = "0s" }: { className?: string; delay?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`twinkle pointer-events-none absolute fill-current ${className}`} style={{ animationDelay: delay }}>
      <path d="M12 0C12.800 8 16 11.200 24 12C16 12.800 12.800 16 12 24C11.200 16 8 12.800 0 12C8 11.200 11.200 8 12 0Z" />
    </svg>
  );
}
