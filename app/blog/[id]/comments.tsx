import { getComments } from "@/lib/posts";

export default async function Comments({ postId }: { postId: string }) {
  const comments = await getComments(postId);

  return (
    <ul className="space-y-4">
      {comments.map((c) => (
        <li key={c.id} className="rounded-lg border border-zinc-200 p-4">
          <p className="font-semibold">{c.email}</p>
          <p className="mt-1 text-zinc-600">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}
