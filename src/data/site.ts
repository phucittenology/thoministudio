import gallery from "./gallery.json";

export const site = {
  name: "Thỏ Mini Studio",
  tagline: "Chụp Ảnh Bầu GenZ",
  phone: "0707305816",
  phoneDisplay: "0707 305 816",
  zalo: "https://zalo.me/0707305816",
  facebook: "https://www.facebook.com/AnhBauGenz",
  maps: "https://www.google.com/maps/place/Th%E1%BB%8F+Mini+studio/@10.7797283,106.6336347,17z/data=!4m6!3m5!1s0x31752f2c0c09785f:0x946077a69a30863a!8m2!3d10.7797283!4d106.6336347!16s%2Fg%2F11xrzvmf0k?hl=vi",
};

export const nav = [
  { href: "#concept", label: "Concept bầu" },
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#goi-chup", label: "Gói chụp" },
  { href: "#danh-gia", label: "Đánh giá" },
  { href: "#dat-lich", label: "Liên hệ" },
];

export type Photo = { src: string; width: number; height: number };

export const filters = [
  "Nhẹ nhàng",
  "Áo dài",
  "Cá tính",
  "Gia đình",
  "Theo mùa & độc đáo",
] as const;

export type Concept = {
  id: string;
  name: string;
  filter: (typeof filters)[number];
  description: string;
  outfit: string;
  cover: string;
  photos: Photo[];
};

const caTinh = "/dich-vu/ca-tinh";

export const concepts: Concept[] = [
  {
    id: "nang-tho",
    name: "Nàng Thơ",
    filter: "Nhẹ nhàng",
    description: "Váy trắng kem mềm mại bên hoa tươi, ánh sáng ấm và trong trẻo.",
    outfit: "Váy trắng, hoa tươi",
    cover: "/dich-vu/nang-tho/122363156258208743.jpg",
    photos: gallery["nang-tho"],
  },
  {
    id: "ao-dai",
    name: "Áo Dài Hoa Đào",
    filter: "Áo dài",
    description: "Áo dài lụa hồng, hoa đào và hoa sen cho bộ ảnh đậm nét Á Đông.",
    outfit: "Áo dài, hoa cài tóc",
    cover: "/dich-vu/ao-dai-a-dong/122362642334208743.jpg",
    photos: gallery["ao-dai-a-dong"],
  },
  {
    id: "denim",
    name: "Denim GenZ",
    filter: "Cá tính",
    description: "Croptop, quần jeans và thần thái tự tin. Bụng bầu là điểm nhấn.",
    outfit: "Croptop, jeans",
    cover: `${caTinh}/122363492768208743.jpg`,
    photos: gallery.denim,
  },
  {
    id: "gia-dinh",
    name: "Gia Đình & Cặp Đôi",
    filter: "Gia đình",
    description: "Khoảnh khắc mẹ bầu bên chồng, bé lớn hoặc người thân yêu.",
    outfit: "Đồ đôi, đồ gia đình",
    cover: "/bia/gia-dinh-cap-doi.jpg",
    photos: gallery["gia-dinh-cap-doi"],
  },
  {
    id: "nu-than",
    name: "Nữ Thần",
    filter: "Nhẹ nhàng",
    description: "Khăn voan bay, đầm dài và ánh sáng nghệ thuật sang trọng.",
    outfit: "Đầm dài, khăn voan",
    cover: "/bia/nu-than.jpg",
    photos: gallery["nu-than"],
  },
  {
    id: "vest-trang",
    name: "Vest Trắng & Hồng Nhung",
    filter: "Cá tính",
    description: "Vest trắng phom rộng, mũ cói và hồng nhung như một trang tạp chí.",
    outfit: "Vest, mũ cói",
    cover: `${caTinh}/122363514206208743.jpg`,
    photos: gallery["vest-trang"],
  },
  {
    id: "giang-sinh",
    name: "Giáng Sinh",
    filter: "Theo mùa & độc đáo",
    description: "Cây thông phủ tuyết, hộp quà và gấu bông cho mùa lễ hội.",
    outfit: "Đồ len, phụ kiện lông",
    cover: "/bia/giang-sinh.jpg",
    photos: gallery["giang-sinh"],
  },
  {
    id: "linh-vat-de",
    name: "Linh Vật Dê",
    filter: "Theo mùa & độc đáo",
    description: "Khung cảnh huyền ảo cùng linh vật dê sừng lớn, tông hồng, trắng hoặc nâu.",
    outfit: "Đầm lụa, khăn voan",
    cover: "/bia/linh-vat-de.jpg",
    photos: gallery["linh-vat-de"],
  },
  {
    id: "dong-que",
    name: "Đồng Quê",
    filter: "Nhẹ nhàng",
    description: "Đồng cỏ xanh, giỏ trái cây và cừu nhỏ cho bộ ảnh tươi vui.",
    outfit: "Váy ren trắng",
    cover: "/bia/dong-que.jpg",
    photos: gallery["dong-que"],
  },
];

export const services = [
  { title: "Tư vấn concept", text: "Mẹ chia sẻ sở thích và tuần thai, studio gợi ý concept phù hợp trước ngày chụp." },
  { title: "Make-up", text: "Trang điểm và làm tóc theo đúng tinh thần concept mẹ đã chọn." },
  { title: "Trang phục", text: "Váy bầu, áo dài, vest hay denim đi cùng concept, mẹ không cần tự chuẩn bị." },
  { title: "Chụp ảnh", text: "Chụp tại studio với bối cảnh dựng sẵn. Mẹ có thể rủ chồng và bé cùng tham gia." },
];

// Giá và quyền lợi lấy từ bản thiết kế demo, cần studio xác nhận trước khi chạy thật.
export const packages = [
  {
    name: "Gói Mini Ngọt Ngào",
    note: "Nhanh gọn, nhẹ nhàng cho mẹ bầu",
    price: "1.490.000đ",
    items: ["01 concept tùy chọn tại studio", "01 bộ váy bầu và phụ kiện", "Make-up và làm tóc cho mẹ", "10 ảnh retouch và toàn bộ file gốc"],
  },
  {
    name: "Gói GenZ",
    note: "Đa dạng phong cách, trọn vẹn kỷ niệm",
    price: "2.290.000đ",
    featured: true,
    items: ["02 concept tùy chọn", "02 bộ trang phục và phụ kiện", "Make-up, đổi kiểu tóc theo concept", "Chụp cùng bố bé", "20 ảnh retouch và toàn bộ file gốc"],
  },
  {
    name: "Gói Family Kỷ Niệm",
    note: "Lưu giữ trọn bộ cùng gia đình",
    price: "3.190.000đ",
    items: ["03 concept tùy chọn và hoa tươi", "03 bộ trang phục cho mẹ, đồ phối cho bố", "Make-up, thay đổi layout tóc", "01 ảnh ép gỗ để bàn", "30 ảnh retouch và toàn bộ file gốc"],
  },
];
