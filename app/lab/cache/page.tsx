import { cacheLife } from "next/cache";
import Stamp, { timeNow } from "../stamp";

export default async function CachePage() {
  "use cache";
  cacheLife({ revalidate: 20 }); // dựng lại sau 20 giây
  const time = timeNow();

  return (
    <main>
      <h1 className="text-3xl font-bold">Cache có hạn</h1>
      <div className="mt-6 max-w-xs">
        <Stamp title="Cache 20 giây" hint="mỗi 20 giây" time={time} />
      </div>
    </main>
  );
}
