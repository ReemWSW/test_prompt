"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

const API_URL = "http://localhost:8081";

interface Todo {
  id: number;
  title: string;
  description: string;
  status: string;
  created_at: string;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`${API_URL}/todos`);
      setTodos(response.data || []);
    } catch (err) {
      setError("ไม่สามารถโหลดข้อมูลได้ กรุณาตรวจสอบว่า backend ทำงานอยู่");
      console.error("Error fetching todos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async (title: string, description: string) => {
    try {
      const response = await axios.post(`${API_URL}/todos`, {
        title,
        description,
        status: "pending",
      });
      setTodos([response.data, ...todos]);
    } catch (err) {
      alert("ไม่สามารถเพิ่มงานได้");
      console.error("Error adding todo:", err);
    }
  };

  const handleUpdateTodo = async (id: number, title: string, description: string, status: string) => {
    try {
      const response = await axios.put(`${API_URL}/todos/${id}`, {
        title,
        description,
        status,
      });
      setTodos(todos.map((todo) => (todo.id === id ? response.data : todo)));
    } catch (err) {
      alert("ไม่สามารถอัปเดตงานได้");
      console.error("Error updating todo:", err);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    if (!confirm("คุณต้องการลบงานนี้หรือไม่?")) return;

    try {
      await axios.delete(`${API_URL}/todos/${id}`);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (err) {
      alert("ไม่สามารถลบงานได้");
      console.error("Error deleting todo:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📝 Todo List</h1>
          <p className="text-gray-600">จัดการงานของคุณได้อย่างง่ายดาย</p>
        </div>

        <TodoForm onSubmit={handleAddTodo} />

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            รายการงาน ({todos.length})
          </h2>
          <button
            onClick={fetchTodos}
            className="bg-purple-300 text-white py-2 px-4 rounded-lg hover:bg-purple-400 transition-colors shadow-sm"
            disabled={loading}
          >
            🔄 รีเฟรช
          </button>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-300 border-t-transparent"></div>
            <p className="text-gray-600 mt-4">กำลังโหลดข้อมูล...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {!loading && !error && todos.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">😊 ยังไม่มีงานในระบบ</p>
            <p className="text-gray-400 text-sm mt-2">เริ่มต้นโดยการเพิ่มงานใหม่ด้านบน</p>
          </div>
        )}

        {!loading && !error && todos.length > 0 && (
          <div>
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={handleUpdateTodo}
                onDelete={handleDeleteTodo}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
