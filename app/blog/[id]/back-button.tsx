"use client";

import { useRouter } from "next/navigation";

// Quay về trang trước (giữ nguyên từ khóa và số trang của danh sách)
export default function BackButton() {
  const router = useRouter();

  function goBack() {
    // mở thẳng link bài viết thì không có trang trước: về /blog
    if (window.history.length > 1) router.back();
    else router.push("/blog");
  }

  return (
    <button onClick={goBack} className="hover:text-black">
      ← Quay lại
    </button>
  );
}
