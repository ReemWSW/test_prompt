"use client";

import { useState } from "react";

interface Todo {
  id: number;
  title: string;
  description: string;
  status: string;
  created_at: string;
}

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: number, title: string, description: string, status: string) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editStatus, setEditStatus] = useState(todo.status);
  const [error, setError] = useState("");

  const handleUpdate = () => {
    if (!editTitle.trim()) {
      setError("กรุณากรอกชื่องาน");
      return;
    }

    setError("");
    onUpdate(todo.id, editTitle, editDescription, editStatus);
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    in_progress: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
  };

  const statusLabels: Record<string, string> = {
    pending: "รอดำเนินการ",
    in_progress: "กำลังทำ",
    completed: "เสร็จสิ้น",
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-5 mb-4 border-l-4 border-purple-300">
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">ชื่องาน</label>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none"
          />
          {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียด</label>
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none resize-none"
            rows={2}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">สถานะ</label>
          <select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none"
          >
            <option value="pending">รอดำเนินการ</option>
            <option value="in_progress">กำลังทำ</option>
            <option value="completed">เสร็จสิ้น</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleUpdate}
            className="flex-1 bg-green-400 text-white py-2 px-4 rounded-lg hover:bg-green-500 transition-colors"
          >
            บันทึก
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setEditTitle(todo.title);
              setEditDescription(todo.description);
              setEditStatus(todo.status);
              setError("");
            }}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mb-4 border-l-4 border-pink-300 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800">{todo.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[todo.status]}`}>
          {statusLabels[todo.status]}
        </span>
      </div>

      {todo.description && (
        <p className="text-gray-600 mb-3 text-sm leading-relaxed">{todo.description}</p>
      )}

      <div className="flex justify-between items-center">
        <p className="text-xs text-gray-400">
          สร้างเมื่อ: {formatDate(todo.created_at)}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-400 text-white py-1.5 px-4 rounded-lg hover:bg-blue-500 transition-colors text-sm"
          >
            แก้ไข
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="bg-red-400 text-white py-1.5 px-4 rounded-lg hover:bg-red-500 transition-colors text-sm"
          >
            ลบ
          </button>
        </div>
      </div>
    </div>
  );
}
