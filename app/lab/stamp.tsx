export function timeNow() {
  return new Date().toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
}

type Props = { title: string; hint: string; time: string };

export default function Stamp({ title, hint, time }: Props) {
  return (
    <div className="rounded-xl border border-zinc-200 p-5">
      <p className="font-medium">{title}</p>
      <p className="mt-2 font-mono text-3xl">{time}</p>
      <p className="mt-2 text-sm text-zinc-500">{hint}</p>
    </div>
  );
}
