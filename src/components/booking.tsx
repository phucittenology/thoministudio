"use client";

import { createContext, useContext, useState, type FormEvent, type ReactNode } from "react";
import { concepts, packages, site } from "@/data/site";
import { burstFrom } from "./effects";

const DEFAULT_CHOICE = "Tư vấn concept phù hợp";

const BookingContext = createContext<{
  choice: string;
  setChoice: (choice: string) => void;
} | null>(null);

function useBooking() {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking must be used inside BookingProvider");
  return value;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState(DEFAULT_CHOICE);
  return <BookingContext value={{ choice, setChoice }}>{children}</BookingContext>;
}

/** Cuộn tới form và chọn sẵn concept hoặc gói chụp. */
export function BookLink({
  choice,
  className,
  onSelect,
  children,
}: {
  choice: string;
  className: string;
  onSelect?: () => void;
  children: ReactNode;
}) {
  const { setChoice } = useBooking();
  return (
    <a
      href="#dat-lich"
      className={className}
      data-burst
      onClick={() => {
        setChoice(choice);
        onSelect?.();
      }}
    >
      {children}
    </a>
  );
}

function today() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function BookingForm() {
  const { choice, setChoice } = useBooking();
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const phone = get("phone").replace(/[\s.-]/g, "");
    const date = get("date");

    if (!get("name")) return setError("Mẹ nhập giúp studio tên nhé.");
    if (!/^(0|\+84)\d{9}$/.test(phone))
      return setError("Số điện thoại chưa đúng. Ví dụ: 0901234567.");
    if (date && date < today()) return setError("Ngày chụp cần từ hôm nay trở đi.");
    setError("");

    const text = [
      `Chào ${site.name}, mình muốn đặt lịch chụp ảnh bầu.`,
      `Tên: ${get("name")}`,
      `SĐT / Zalo: ${phone}`,
      get("week") && `Tuần thai: ${get("week")}`,
      date && `Ngày dự kiến: ${date.split("-").reverse().join("/")}`,
      `Quan tâm: ${choice}`,
      get("note") && `Ghi chú: ${get("note")}`,
    ]
      .filter(Boolean)
      .join("\n");

    burstFrom(event.currentTarget);
    setMessage(text);
    void copy(text);
  }

  const label = "block space-y-1.5 text-sm font-semibold";
  return (
    <>
      {message && (
      <div role="status" className="relative rounded-[2rem] bg-white p-6 text-ink shadow-[0_40px_80px_-24px_rgb(45_5_22/0.7)] sm:p-9">
        <h3 className="font-display text-2xl font-bold sm:text-3xl">Còn một bước nữa</h3>
        <p className="mt-2 text-muted">
          {copied
            ? "Nội dung đặt lịch đã được sao chép. Mẹ mở Zalo, dán vào khung chat và bấm gửi nhé."
            : "Mẹ sao chép nội dung bên dưới, rồi dán vào khung chat Zalo của studio nhé."}
        </p>
        <textarea
          readOnly
          aria-label="Nội dung đặt lịch"
          rows={8}
          value={message}
          className="field mt-5 bg-blush"
        />
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Mở Zalo để gửi
          </a>
          <button type="button" className="btn btn-outline" onClick={() => copy(message)}>
            Sao chép lại
          </button>
          <button type="button" className="btn text-rose" onClick={() => setMessage("")}>
            Sửa thông tin
          </button>
        </div>
      </div>
      )}
    {/* Giữ form trong DOM để không mất thông tin khi khách quay lại sửa. */}
    <form hidden={Boolean(message)} noValidate onSubmit={handleSubmit} className="relative rounded-[2rem] bg-white p-6 text-ink shadow-[0_40px_80px_-24px_rgb(45_5_22/0.7)] sm:p-9">
      <h3 className="font-display text-2xl font-bold sm:text-3xl">Đặt lịch chụp / Nhận tư vấn</h3>
      <p className="mt-2 text-sm text-muted">
        Điền thông tin, trang sẽ soạn sẵn tin nhắn để mẹ gửi studio qua Zalo.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className={label}>
          <span>Tên mẹ bầu *</span>
          <input name="name" required autoComplete="name" placeholder="VD: Minh Anh" className="field" />
        </label>
        <label className={label}>
          <span>Số điện thoại / Zalo *</span>
          <input name="phone" required type="tel" autoComplete="tel" placeholder="VD: 09xx xxx xxx" className="field" />
        </label>
        <label className={label}>
          <span>Tuần thai hiện tại</span>
          <input name="week" placeholder="VD: 29 tuần" className="field" />
        </label>
        <label className={label}>
          <span>Ngày dự kiến chụp</span>
          <input
            name="date"
            type="date"
            className="field"
            onFocus={(e) => {
              e.currentTarget.min = today();
            }}
          />
        </label>
        <label className={`${label} sm:col-span-2`}>
          <span>Gói chụp / concept quan tâm</span>
          <select value={choice} onChange={(e) => setChoice(e.target.value)} className="field">
            <option>{DEFAULT_CHOICE}</option>
            <optgroup label="Concept">
              {concepts.map((c) => (
                <option key={c.id}>{`Concept ${c.name}`}</option>
              ))}
            </optgroup>
            <optgroup label="Gói chụp">
              {packages.map((p) => (
                <option key={p.name}>{p.name}</option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          <span>Ghi chú thêm</span>
          <textarea name="note" rows={3} placeholder="Mẹ muốn chụp cùng bố, hoặc thích tông màu nào..." className="field" />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-blush px-4 py-3 text-sm font-semibold text-rose-deep">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary mt-5 w-full">
        Soạn tin đặt lịch
      </button>
    </form>
    </>
  );
}
