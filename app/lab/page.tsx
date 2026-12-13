import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { connection } from "next/server";
import ClientStamp from "./client-stamp";
import Stamp, { timeNow } from "./stamp";

async function BuildStamp() {
  "use cache";
  cacheLife("max");
  const time = timeNow();
  return <Stamp title="Lúc build" hint="dựng một lần" time={time} />;
}

async function LiveStamp() {
  await connection(); // chờ có người xem rồi mới chạy
  await new Promise((r) => setTimeout(r, 2000)); // giả lập việc chậm
  const time = timeNow();
  return (
    <Stamp title="Mỗi lần xem" hint="dựng theo yêu cầu" time={time} />
  );
}

export default function Lab() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Phòng thí nghiệm render</h1>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <BuildStamp />
        <Suspense
          fallback={
            <Stamp title="Mỗi lần xem" hint="đang chờ…" time="--:--:--" />
          }
        >
          <LiveStamp />
        </Suspense>
        <ClientStamp />
      </div>
    </main>
  );
}
