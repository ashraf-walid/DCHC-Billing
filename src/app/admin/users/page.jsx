// src/app/admin/users/page.jsx

"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const router = useRouter();

  // 📌 Download users from the API
  async function fetchUsers() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        router.push("/");
        throw new Error(`HTTP ${res.status}${text ? `: ${text}` : ""}`);
      }
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      console.error("Failed to load users:", err);
      setErrorMsg("حدث خطأ أثناء تحميل المستخدمين. الرجاء المحاولة لاحقًا.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search delay 300ms
  useEffect(() => {
    const id = setTimeout(() => setDebounced(search.trim().toLowerCase()), 300);
    return () => clearTimeout(id);
  }, [search]);

  const filtered = useMemo(() => {
    if (!debounced) return users;
    return users.filter((u) => {
      const hay = [u.username, u.name, u.debitCode]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(debounced);
    });
  }, [users, debounced]);

  // 📌 Add a new user
  async function addUser() {
    const username = prompt("Enter username:");
    const password = prompt("Enter password:");
    const name = prompt("Enter Office name :");
    const debitCode = prompt("Enter debit code:");

    if (!username || !password || !debitCode) return;

    await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, debitCode, name }),
    });

    fetchUsers(); // Update the table
  }

  // 📌 Edit user
  async function editUser(id) {
    const username = prompt("Enter new username:");
    const password = prompt("Enter new password:");

    if (!username && !password) return;

    await fetch(`/api/admin/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    fetchUsers();
  }

  // 📌 Delete user
  async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;

    await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    fetchUsers();
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Admin Panel</h1>
      {/* Search bar */}
      <div className="mb-4 flex flex-col md:flex-row gap-3 md:items-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث باسم المستخدم/اسم المكتب/كود العميل"
          className="w-full md:w-80 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="text-sm text-gray-600">
          {filtered.length} مستخدم
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        <button
          onClick={addUser}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          ➕ إضافة مستخدم
        </button>
        <Link
          href="/customers"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          الانتقال إلى صفحة الفواتير
        </Link>
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : errorMsg ? (
        <p className="text-red-600">{errorMsg}</p>
      ) : filtered.length === 0 ? (
        <div className="text-gray-600">لا توجد نتائج مطابقة.</div>
      ) : (
        <table className="w-full border-collapse text-center border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">nu</th>
              <th className="border p-2">User name</th>
              <th className="border p-2">password</th>
              <th className="border p-2">Office name</th>
              <th className="border p-2">Debit Code</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u , i) => (
              <tr key={u._id}>
                <td className="border p-2">{i + 1}</td>
                <td className="border p-2">{u.username}</td>
                <td className="border p-2">{u.hasPassword ? "✅ Set" : "❌ Not set"}</td>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.debitCode}</td>
                <td className="border p-2 flex gap-2 justify-center items-center">
                  <button
                    onClick={() => editUser(u._id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    ✏ Edit
                  </button>
                  <button
                    onClick={() => deleteUser(u._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
