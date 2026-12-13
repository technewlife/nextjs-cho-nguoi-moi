# Next.js cho người mới

Mã nguồn blog được làm dần qua series [Next.js cho người mới](https://www.youtube.com/playlist?list=PLUJCp67BdLF4) của kênh [TechNewLife](https://www.youtube.com/@TechNewLife?sub_confirmation=1).

| Tập | Video | Mã cuối tập |
| --- | --- | --- |
| 1 | [Cài đặt và tạo dự án đầu tiên](https://youtu.be/igh2HctrNso) | xem `tap-3` |
| 2 | [Layout, lấy dữ liệu và cache](https://youtu.be/mKACRzaUyBk) | xem `tap-3` |
| 3 | [Server Actions và form](https://youtu.be/G60U2uCgPNw) | `tap-3` |
| 4 | [PostgreSQL, Docker và Drizzle](https://youtu.be/v5NMU1f0Ly8) | `tap-4` |
| 5 | [Đăng ký, đăng nhập](https://youtu.be/n-zbl3vt4yY) | `tap-5` |
| 6 | [Tìm kiếm và phân trang](https://youtu.be/A2ekOvFapUE) | `tap-6` |
| 7 | [Nút Thích, Server và Client Component](https://youtu.be/ZejwF0WDUhE) | `tap-7` |
| 8 | [Next.js dựng trang khi nào](https://youtu.be/HDJ80tsjoyU) | `tap-8` |
| 9 | [Bình luận và phân quyền tác giả](https://youtu.be/KqJ25hdQmA4) | `tap-9` |
| 10 | [Tự làm API cho blog](https://youtu.be/rWbx8EK9IIA) | `tap-10` |
| 11 | [Ảnh bìa, font và logo](https://youtu.be/yic2EMxpkxk) | `tap-11` |
| 12 | [SEO và Metadata](https://youtu.be/DKHg1SelGIo) | `tap-12` |

Xem mã đúng như cuối một tập:

```
git checkout tap-5
```

## Chạy bản mới nhất

Cần Node.js và Docker.

```
docker run --name blog-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=blog -p 5432:5432 -v blog-data:/var/lib/postgresql/data -d postgres:17
```

Chép `.env.example` thành `.env.local`, điền `SESSION_SECRET` và `API_TOKEN` (cách tạo ghi ngay trong file). Rồi:

```
npm install
npx drizzle-kit push
npm run seed
npm run dev
```

Mở http://localhost:3000. Các tài khoản và mật khẩu trong dữ liệu mẫu chỉ để học trên máy bạn.
