"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function PostClientPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // ดึงข้อมูลจาก API จริง (jsonplaceholder)
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data); // เก็บข้อมูลโพสต์ใน state
        setLoading(false); // ตั้งค่า loading เป็น false เมื่อดึงข้อมูลเสร็จ
      })
      .catch((err) => {
        setError(err.message); // ถ้ามีข้อผิดพลาดเกิดขึ้น
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>กำลังโหลด...</div>;
  }

  if (error) {
    return <div>เกิดข้อผิดพลาด: {error}</div>;
  }

  return (
    <div>
      <h1>Post List (Client)</h1>
      <ul>
        {posts.map((p: any) => (
          <li key={p.id}>
            <Link href={`/post/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
