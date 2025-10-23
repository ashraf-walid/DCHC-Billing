// src/components/CustomerTable.js
"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { fetchWithAuth } from "@/lib/api";
import InvoiceModal from "./InvoiceModal/InvoiceModal";
import { formatCustomDate } from "@/lib/utils";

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
  const [loading, setLoading] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState("");

  // Search filters
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paidFilter, setPaidFilter] = useState("all"); 
  const [isAllData, setIsAllData] = useState(true);

  // Fetch data from customers API and save it in NAVIS-INVOICES.json
  const handleFetch = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/customers", {
        method: "GET",
      });

      if (!response.ok) throw new Error("Request failed");

      window.location.reload();

      console.log("✅ API called successfully");
    } catch (error) {
      console.error("❌ Error calling API:", error);
    } finally {
      setLoading(false);
    }
  };

  const openInvoice = (row) => {
    setInvoice(row);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setInvoice(null);
  };

  // Fetch data from BasicInvoiceData API
  const { data = [], isLoading, error, } = useQuery({
    queryKey: ["customers"],
    queryFn: async ({ signal }) => {
      try {
        const url = "/api/BasicInvoiceData";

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
          console.error("❌ [CustomerTable] Unexpected response format:", responseData);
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

  const filteredData = useMemo(() => {
    if (!Array.isArray(data)) return [];
    let result = data;

    // SEARCH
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

    // PAYMENT STATUS
    if (paidFilter !== "all") {
      result = result.filter((row) => String(row.PaidInFull) === paidFilter);
    }

    // ALL DATA
    if (!isAllData) {
      result = result.filter((row) => row.details);
    }

    return result;
  }, [data, debouncedSearch, paidFilter, isAllData]);

  // Get user role from sessionStorage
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

  // Render table content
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
            className={`px-2 py-1 text-xs rounded-full ${row.Status === "Final"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
              }`}
          >
            {row.Status === "Final" ? "نهائي" : row.Status || "معلق"}
          </span>
        </td>
        <td className="px-3 py-2 text-sm">{row["Contract Customer"] || "-"}</td>
        <td className="px-3 py-2 text-sm">{row["Key Word 2"] || "-"}</td>
        <td className="px-3 py-2 text-sm">
          {/* {formatCustomDate(row["Final_Date"])} */}
          {row['details']?.["InvoiceIssueDate"]}
        </td>
        <td
          dir="ltr"
          className="px-1 py-1 text-sm truncate max-w-52"
          title={row["Payee"] || "-"}
        >
          {row["Payee"] || "-"}
        </td>
        <td className="px-3 py-2 text-sm">
          {row["Owed"] ? `${Number(row["Owed"]) + 5} ${row.Currency || "EGP"}` : "-"}
        </td>
        <td className="px-3 py-2 text-sm">
          <span
            className={`px-2 py-1 text-xs rounded-full ${row.PaidInFull === "true"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
              }`}
          >
            {row.PaidInFull === "true" ? "مدفوعة" : "غير مدفوعة"}
          </span>
        </td>
        <td className="px-3 py-2 text-sm">
          <button
            onClick={() => {
              openInvoice(row);
              setPreviewInvoice("preview");
            }}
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
      <div className="mb-6"><h2 className="text-xl font-semibold text-gray-800">فواتير العملاء</h2></div>
      {userRole === "admin" && (
        <div className="mb-4 inline-flex ml-4">
          <Link
            href="/admin/users"
            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-white text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <span>لوحة إدارة المستخدمين</span>
          </Link>
        </div>
      )}
      {userRole === "admin" && (
        <button
          onClick={handleFetch}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 text-white text-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {loading ? "جارٍ التنفيذ..." : "أعادة تحميل الفواتير"}
        </button>
      )}
      {/* Advanced Search Bar (Client Side) */}
      <div className="mb-4 grid grid-cols-1 md:grid-cols-5 gap-3 items-center justify-center">
        {/* Search Input */}
        <div className="md:col-span-2">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="ابحث برقم المسودة/النهائي/العميل/المستفيد/البوليصة"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Paid Select */}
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
        {/* All Data Select */}
        <div className="flex items-center justify-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white hover:bg-gray-50 transition-colors cursor-pointer">
          <label 
            htmlFor="allDataCheckbox" 
            className="flex items-center gap-2 cursor-pointer select-none w-full"
          >
            <input
              id="allDataCheckbox"
              type="checkbox"
              checked={isAllData}
              onChange={(e) => setIsAllData(e.target.checked)}
              className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
            />
            <span className="text-sm text-gray-700">
              عرض جميع البيانات
            </span>
          </label>
        </div>
        {/* Result Count and Reset Button */}
        <div className="md:col-span-5 flex items-center justify-between mt-1">
          <div className="text-sm text-gray-600">
            {Array.isArray(filteredData) ? filteredData.length : 0} نتيجة
          </div>
          <button
            onClick={() => { setSearchText(""); setPaidFilter("all"); setIsAllData(true); }}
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
                رقم الدرافت
              </th>
              <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                رقم الفاينال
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
      <InvoiceModal
        isOpen={isOpen}
        invoice={invoice}
        closeModal={closeModal}
        previewInvoice={previewInvoice}
        setPreviewInvoice={setPreviewInvoice} />
    </div>
  );
}
