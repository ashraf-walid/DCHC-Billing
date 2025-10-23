"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function InvoicePage() {
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      const res = await fetch("/api/navis-webhook");
      const data = await res.json();
      try {
        if (data.ok) setInvoice(data.data);
        console.log(data)
      } catch (error) {
        console.log(error)
      }
    };

    fetchInvoice();
    const interval = setInterval(fetchInvoice, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!invoice) return (<><Link href="/test" className="text-blue-500 hover:text-blue-700 mt-4 text-lg font-bold underline">go to Test Page</Link><p>📭 لا توجد بيانات بعد</p></>);

  return (
    <div className="p-4" dir="rtl">
      <Link href="/test" className="text-blue-500 hover:text-blue-700 mt-4 text-lg font-bold underline">go to Test Page</Link>
      <h1 className="text-2xl font-bold mb-6">📦 آخر فاتورة مستلمة</h1>
      
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3 text-right text-sm font-semibold">الحقل</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">القيمة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {typeof invoice === 'string' ? (
              <tr>
                <td className="px-6 py-4 font-medium text-gray-900">البيانات الخام</td>
                <td className="px-6 py-4 text-gray-700 whitespace-pre-wrap break-all">{invoice}</td>
              </tr>
            ) : typeof invoice === 'object' && invoice !== null ? (
              Object.entries(invoice).map(([key, value], index) => (
                <tr key={key} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-medium text-gray-900">{key}</td>
                  <td className="px-6 py-4 text-gray-700">
                    {typeof value === 'object' ? (
                      <pre className="text-xs bg-gray-100 p-2 rounded">{JSON.stringify(value, null, 10)}</pre>
                    ) : (
                      String(value)
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-6 py-4 font-medium text-gray-900">القيمة</td>
                <td className="px-6 py-4 text-gray-700">{String(invoice)}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
