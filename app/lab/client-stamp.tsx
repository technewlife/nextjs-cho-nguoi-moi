"use client";

import { useEffect, useState } from "react";
import Stamp, { timeNow } from "./stamp";

export default function ClientStamp() {
  const [time, setTime] = useState("đang tải…");

  useEffect(() => {
    const id = setInterval(() => setTime(timeNow()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Stamp title="Ở trình duyệt" hint="đồng hồ của máy bạn" time={time} />
  );
}
