// src/app/(user)/post/[id]/page.tsx

"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useComments } from "@/store/comments";

export default function PostCommentsPage() {
  const { id } = useParams(); // ดึง post id จาก URL
  const { items, loading, error, fetchByPostId } = useComments();

  useEffect(() => {
    if (id) fetchByPostId(Number(id));
  }, [id, fetchByPostId]);

  if (loading) return <p>กำลังโหลด...</p>;
  if (error) return <p>ผิดพลาด: {error}</p>;

  return (
    <div>
      <h1>Comments for Post {id}</h1>
      <ul>
        {items.map((c) => (
          <li key={c.id} style={{ marginBottom: "1rem" }}>
            <h2>{c.name}</h2>
            <p>{c.body}</p>
            <small>✉️ {c.email}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
