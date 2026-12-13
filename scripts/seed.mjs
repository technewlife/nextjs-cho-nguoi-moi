// Nạp 45 bài viết mẫu để thử tìm kiếm và phân trang.
// Chạy: npm run seed   (XÓA toàn bộ bài viết cũ, chỉ dùng trên máy của bạn)
import pg from "pg";

// Bài mới nhất nằm đầu danh sách
const titles = [
  "Next.js là gì? Giải thích cho người mới",
  "Cài đặt Next.js trên Windows từng bước",
  "App Router khác gì Pages Router trong Next.js?",
  "Layout lồng nhau trong Next.js",
  "Server Component và Client Component trong Next.js",
  "Server Actions trong Next.js: gửi form không cần API",
  "Cache Components trong Next.js 16",
  "Suspense và streaming trong Next.js",
  "proxy.ts thay thế middleware trong Next.js 16",
  "Deploy Next.js lên Vercel",
  "Tối ưu hình ảnh với next/image",
  "React là gì? Component và props",
  "useState: quản lý trạng thái đơn giản",
  "useEffect: khi nào nên dùng, khi nào không",
  "Form trong React 19 với useActionState",
  "Chia nhỏ component trong React cho dễ đọc",
  "Key trong danh sách React: vì sao cần",
  "Context trong React: chia sẻ dữ liệu",
  "Async/await trong JavaScript dễ hiểu",
  "Destructuring và spread trong JavaScript",
  "TypeScript cho người mới: kiểu dữ liệu cơ bản",
  "Promise và fetch: lấy dữ liệu từ API",
  "Array.map, filter, reduce",
  "Module import/export trong JavaScript",
  "Xử lý lỗi với try/catch",
  "Optional chaining và nullish coalescing",
  "PostgreSQL là gì? Cài bằng Docker",
  "Drizzle ORM: select, insert, update, delete",
  "Khóa chính và khóa ngoại trong database",
  "Chỉ mục (index) giúp truy vấn nhanh hơn",
  "LIMIT và OFFSET trong SQL",
  "Băm mật khẩu bằng bcrypt đúng cách",
  "Cookie và JWT: phiên đăng nhập là gì",
  "Biến môi trường và file .env",
  "Git cơ bản: commit, branch, merge",
  "Docker cho người mới: container là gì",
  "VS Code: 10 phím tắt tiết kiệm thời gian",
  "Tailwind CSS: viết giao diện nhanh hơn",
  "Responsive design với flexbox",
  "Cách đọc thông báo lỗi khi mới học lập trình",
  "Lộ trình học web full-stack cho người mới",
  "Viết README tốt cho dự án cá nhân",
  "Debug với console.log và DevTools",
  "Chuẩn bị CV lập trình viên web đầu tiên",
  "Làm dự án blog đầu tiên từ A đến Z",
];

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const { rows } = await client.query("SELECT id FROM users LIMIT 1");
const authorId = rows[0]?.id ?? null;

// CASCADE: xóa luôn lượt thích và bình luận của các bài cũ (bảng likes, comments trỏ tới posts)
await client.query("TRUNCATE posts RESTART IDENTITY CASCADE");
// thêm từ cũ đến mới, để bài mới nhất có id lớn nhất
for (const title of [...titles].reverse()) {
  const body = `Bài viết mẫu: ${title}. Chỉ để thử tìm kiếm và phân trang.`;
  await client.query(
    "INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3)",
    [title, body, authorId],
  );
}

console.log(`Đã thêm ${titles.length} bài viết mẫu.`);
await client.end();
