"use client";

import { useState } from "react";

interface TodoFormProps {
  onSubmit: (title: string, description: string) => void;
  initialData?: { title: string; description: string };
  buttonText?: string;
}

export default function TodoForm({ onSubmit, initialData, buttonText = "เพิ่มงาน" }: TodoFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("กรุณากรอกชื่องาน");
      return;
    }

    setError("");
    onSubmit(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          ชื่องาน <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-transparent outline-none transition"
          placeholder="เช่น ซื้อของ ทำการบ้าน..."
        />
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          รายละเอียด
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-transparent outline-none transition resize-none"
          rows={3}
          placeholder="รายละเอียดเพิ่มเติม..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-pink-300 to-purple-300 text-white font-medium py-2 px-4 rounded-lg hover:from-pink-400 hover:to-purple-400 transition-all duration-200 shadow-md"
      >
        {buttonText}
      </button>
    </form>
  );
}
