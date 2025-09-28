// src/app/amanat/page.jsx
"use client";

import Link from "next/link";

export default function AmanatPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <div className="bg-white rounded-xl shadow p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">تقدير الأمانات</h1>
          <p className="text-gray-600 mb-6">هذه صفحة مبدئية لتقدير الأمانات. يمكنك العودة لاحقاً لإكمال البيانات المطلوبة.</p>

          <div className="flex gap-3">
            <Link href="/" className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">العودة للصفحة الرئيسية</Link>
            <Link href="/login" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">تسجيل الدخول</Link>
          </div>
        </div>
      </div>
    </main>
  );
}


