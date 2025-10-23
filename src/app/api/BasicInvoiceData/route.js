// src/app/api/BasicInvoiceData/route.js
import { NextResponse } from "next/server";
import { requireAuth, AuthError } from "@/lib/auth";
import data from "../../../../NAVIS-INVOICES.json"; 
import webhookData from "../../../../navis-log.json";

export async function GET(req) {
  try {
    const decoded = requireAuth(req);
    const userDebitCode = decoded.debitCode;

    const parsedDetails = webhookData.map((entry) => {
      try {
        const fixedText = entry.rawText.replace(/'/g, '"');
        return JSON.parse(fixedText);
      } catch (err) {
        console.error("❌ Error parsing rawText for entry:", entry, err);
        return null;
      }
    }).filter(Boolean);

    const merged = data.map((invoice) => {
      const finalNbr = invoice["Final Nbr"]?.trim();

      // search for the invoice in the details
      const matched = parsedDetails.find(
        (detail) => detail.SalesId.replace("INV-", "") === finalNbr
      );

      return {
        ...invoice,
        details: matched || null, 
      };
    });

    // ✅ if user is General Manager, return all data
    if (userDebitCode === "0000000000000000") {
      return NextResponse.json(merged);
    }

    // ✅ if user is not General Manager, return only his data
    const filtered = merged.filter(
      (invoice) => invoice["Debit Code"] === userDebitCode
    );

    return NextResponse.json(filtered);
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json(
        { error: "غير مصرح. الرجاء تسجيل الدخول." },
        { status: 401 }
      );
    }

    console.error("❌ [BasicInvoiceData] Error:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
