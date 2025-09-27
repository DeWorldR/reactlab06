// src/store/comments.ts
"use client";

import { create } from "zustand";
import axios from "axios";

type Comment = {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
};

type State = {
  items: Comment[];
  loading: boolean;
  error: string | null;
  fetchByPostId: (id: number) => Promise<void>;
};

export const useComments = create<State>((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchByPostId: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const { data } = await axios.get<Comment[]>(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`
      );
      set({ items: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },
}));
