// src/components/CustomerTable.js
"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { fetchWithAuth } from "@/lib/api";
import InvoiceModal from "./InvoiceModal/InvoiceModal";

const SkeletonRow = () => (
  <tr className="animate-pulse">
    {Array(9)
      .fill(0)
      .map((_, i) => (
        <td key={i} className="px-3 py-4">
          <div className="h-4 bg-gray-200 rounded"></div>
        </td>
      ))}
  </tr>
);

export default function CustomerTable() {
  const [isOpen, setIsOpen] = useState(false);
  const [invoice, setInvoice] = useState(null);
  const [userRole, setUserRole] = useState(null);
  // Search filters
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // Final | Draft | all
  const [paidFilter, setPaidFilter] = useState("all"); // true | false | all
  const [dateFrom, setDateFrom] = useState(""); // yyyy-mm-dd
  const [dateTo, setDateTo] = useState(""); // yyyy-mm-dd

  const openInvoice = (row) => {
    setInvoice(row);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setInvoice(null);
  };

  const { data = [], isLoading, error,} = useQuery({
    queryKey: ["customers"],
    queryFn: async ({ signal }) => {
      try {
        const url = "/api/customers";

        console.log("🌐 [CustomerTable] API Request:", { url });

        const response = await fetchWithAuth(url, { signal });

        console.log("📡 [CustomerTable] Response Received:", { status: response.status, });
          
        if (!response.ok) {
          const errorText = await response.text();
          console.error("❌ [CustomerTable] API Error:", { error: errorText });
          throw new Error(
            `HTTP error! status: ${response.status} - ${errorText}`
          );
        }

        const responseData = await response.json();

        if (!Array.isArray(responseData)) {
          console.error("❌ [CustomerTable] Unexpected response format:",responseData);
          throw new Error("Expected an array of customers");
        }

        return responseData;
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("❌ [CustomerTable] Fetch Error:", { message: error.message, });
        }
        throw error;
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
    onError: (error) => {
      if (error.name !== "AbortError") {
        console.error("❌ [CustomerTable] Query Error:", error.message);
      }
    },
    onSettled: () => {
      console.log("🏁 [CustomerTable] Query settled");
    },
  });

  // Delay search to reduce requests and provide a better experience.
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(searchText.trim()), 300);
    return () => clearTimeout(id);
  }, [searchText]);

  const parseDate = (val) => {
    if (!val) return null;
    const direct = new Date(val);
    if (!isNaN(direct)) return direct;
    const m = String(val).match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (m) return new Date(`${m[3]}-${m[2]}-${m[1]}`);
    return null;
  };

  const filteredData = useMemo(() => {
    if (!Array.isArray(data)) return [];
    let result = data;

    // نص البحث (على عدة أعمدة)
    if (debouncedSearch) {
      const needle = debouncedSearch.toLowerCase();
      result = result.filter((row) => {
        const hay = [
          row["Draft Nbr"],
          row["Final Nbr"],
          row["Contract Customer"],
          row["Payee"],
          row["Key Word 2"],
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(needle);
      });
    }

    // حالة الفاتورة
    if (statusFilter !== "all") {
      result = result.filter((row) => (row.Status || "").includes(statusFilter));
    }

    // حالة الدفع
    if (paidFilter !== "all") {
      result = result.filter((row) => String(row.PaidInFull) === paidFilter);
    }

    // المدى الزمني بناءً على Final_Date إن وجد
    if (dateFrom || dateTo) {
      const from = dateFrom ? parseDate(dateFrom) : null;
      const to = dateTo ? parseDate(dateTo) : null;
      result = result.filter((row) => {
        const d = parseDate(row["Final_Date"] || row["Invoice Date"]);
        if (!d) return true;
        if (from && d < from) return false;
        if (to) {
          const end = new Date(to);
          end.setHours(23, 59, 59, 999);
          if (d > end) return false;
        }
        return true;
      });
    }

    return result;
  }, [data, debouncedSearch, statusFilter, paidFilter, dateFrom, dateTo]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const role = window.sessionStorage.getItem("userRole");
        setUserRole(role);
      } catch (_) {
        setUserRole(null);
      }
    }
  }, []);

  const renderTableContent = () => {
    if (isLoading) {
      return Array(5)
        .fill(0)
        .map((_, i) => <SkeletonRow key={i} />);
    }

    if (error) {
      return (
        <tr>
          <td colSpan="9" className="px-3 py-4 text-center text-red-500">
            {error.message}
          </td>
        </tr>
      );
    }

    if (!filteredData || filteredData.length === 0) {
      return (
        <tr>
          <td colSpan="9" className="px-3 py-4 text-center text-gray-500">
            لا توجد بيانات متاحة
          </td>
        </tr>
      );
    }

    return filteredData.map((row, index) => (
      <tr key={index} className="hover:bg-gray-50">
        <td className="px-3 py-2 text-sm">{row["Draft Nbr"] || "-"}</td>
        <td className="px-3 py-2 text-sm">{row["Final Nbr"] || "-"}</td>
        <td className="px-3 py-2 text-sm">
          <span
            className={`px-2 py-1 text-xs rounded-full ${
              row.Status === "Final"
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {row.Status === "Final" ? "نهائي" : row.Status || "معلق"}
          </span>
        </td>
        <td className="px-3 py-2 text-sm">{row["Contract Customer"] || "-"}</td>
        <td className="px-3 py-2 text-sm">{row["Key Word 2"] || "-"}</td>
        <td className="px-3 py-2 text-sm">{row["Final_Date"] || "-"}</td>
        <td
          dir="ltr"
          className="px-3 py-2 text-sm truncate max-w-40"
          title={row["Payee"] || "-"}
        >
          {row["Payee"] || "-"}
        </td>
        <td className="px-3 py-2 text-sm">
          {row["Owed"] ? `${Number(row["Owed"]) + 5} ${row.Currency || "EGP"}` : "-"}
        </td>
        <td className="px-3 py-2 text-sm">
          <span
            className={`px-2 py-1 text-xs rounded-full ${
              row.PaidInFull === "true"
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {row.PaidInFull === "true" ? "مدفوعة" : "غير مدفوعة"}
          </span>
        </td>
        <td className="px-3 py-2 text-sm">
          <button
            onClick={() => openInvoice(row)}
            className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800"
          >
            معاينة الفاتورة
          </button>
        </td>
      </tr>
    ));
  };

  return (
    <div className="p-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">فواتير العملاء</h2>
      </div>
      {userRole === "admin" && (
        <div className="mb-4">
          <Link
            href="/admin/users"
            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-white text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <span>لوحة إدارة المستخدمين</span>
          </Link>
        </div>
      )}
      {/* Advanced Search Bar (Client Side) */}
      <div className="mb-4 grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="md:col-span-2">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="ابحث برقم المسودة/النهائي/العميل/المستفيد/البوليصة"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">كل الحالات</option>
            <option value="Final">نهائي</option>
            <option value="Draft">مسودة</option>
          </select>
        </div>
        <div>
          <select
            value={paidFilter}
            onChange={(e) => setPaidFilter(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">كل المدفوعات</option>
            <option value="true">مدفوعة</option>
            <option value="false">غير مدفوعة</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="md:col-span-5 flex items-center justify-between mt-1">
          <div className="text-sm text-gray-600">
            {Array.isArray(filteredData) ? filteredData.length : 0} نتيجة
          </div>
          <button
            onClick={() => {
              setSearchText("");
              setStatusFilter("all");
              setPaidFilter("all");
              setDateFrom("");
              setDateTo("");
            }}
            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            إعادة تعيين المرشحات
          </button>
        </div>
      </div>
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                رقم المسودة
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                الرقم النهائي
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                الحالة
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                الرقم الضريبي
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                رقم البوليصة
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                تاريخ الإصدار
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                اسم المستفيد
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                إجمالي المبلغ
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                حالة الدفع
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                الفاتورة
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {renderTableContent()}
          </tbody>
        </table>
      </div>
      <InvoiceModal isOpen={isOpen} invoice={invoice} closeModal={closeModal} />
    </div>
  );
}
