import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Thỏ Mini Studio - Chụp Ảnh Bầu GenZ tại TP.HCM",
  description:
    "Studio chụp ảnh bầu tại TP.HCM: tư vấn concept, make-up và trang phục cho mẹ bầu. Xem concept và đặt lịch qua Zalo 0707 305 816.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`${beVietnam.variable} ${playfair.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
