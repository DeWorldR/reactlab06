// src/app/(user)/post/page.tsx
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type Post = { id: number; title: string };

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<Post[]>("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>กำลังโหลด...</p>;
  if (err) return <p>ผิดพลาด: {err}</p>;

  return (
    <div>
      <h1>Posts (Client fetch with Axios)</h1>
      <ul>
        {posts.slice(0, 5).map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
