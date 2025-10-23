// src/components/InvoiceModal/InvoiceModal.js

import { useState, useEffect } from "react";
import pdfMake, { fonts } from "pdfmake/build/pdfmake";
import vfsFonts from "@/pdf/vfs_fonts";

// Import table generators
import { getMainTableDefinition } from "./tables/mainTable";
import { getSummaryTableDefinition } from "./tables/summaryTable";
import { getFooterTablesDefinition } from "./tables/footerTables";

// Import content generators
import { getHeader } from "./generators/headerGenerator";
import { getBasicData } from "./generators/basicDataGenerator";
import {
  getCustomsNotice,
  getDateSection,
  getFinalSection,
  getSeparatorLine,
  getSeparatorLineWithMargin
} from "./generators/noticesGenerator";

// UI Text Constants
const UI_TEXTS = {
  INVOICE_PREVIEW: "معاينة الفاتورة",
  DOWNLOAD: "تحميل",
  PRINT: "طباعة",
  CLOSE: "إغلاق",
  UPDATE_PREVIEW: "تحديث المعاينة",
  PREVIEW_INSTRUCTION: "اضغط على \"تحديث المعاينة\" لرؤية الفاتورة",
};

const DATA_TEXTS = {
  DESC: "الوصف",
  DATE: "تاريخ  الصرف",
  TARIFF: "التعريفة",
  DAYS: "الأيام",
  CONTAINERS: "العدد",
  PRICE: "السعر",
  TOTAL: "الإجمالي",
};

// ============================================================================
// PDF CONFIGURATION
// ============================================================================

pdfMake.vfs = vfsFonts;

pdfMake.fonts = {
  Cairo: {
    normal: "Cairo-Regular.ttf",
    bold: "Cairo-Bold.ttf",
  },
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function InvoiceModal({ isOpen, invoice, closeModal, previewInvoice, setPreviewInvoice }) {
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    generatePDF(previewInvoice);
    setPreviewInvoice('');
  }, [previewInvoice]);

  // ============================================================================
  // DATA PREPARATION
  // ============================================================================

  const invoiceType = invoice?.['Invoice Type'];

  if(invoiceType === 'فاتورة تحصيل نقدى صادر') {
    DATA_TEXTS.DATE = 'تاريخ  التعتيق';
  }

 const items = Array.isArray(invoice?.details?.SalesInvoiceLines)
  ? invoice.details.SalesInvoiceLines.map((item) => {
      const rate = Number(invoice?.details?.ExchangeRate || 1);
      const price = (Number(item?.SalesPrice || 0) / rate).toFixed(2);
      const total = Math.round(Number(item?.LineAmountEgp) / rate);
      const containers = Number(item?.SalesQty || 0);
      const days = Math.round(total / (containers * price));
      const tariff = item?.externalItemNumberId || "";
      const desc = "";
      const date = "";

      // if (item?.externalItemNumberId === "OTSI20FD") {
      //   desc = "خدمات اخرى مؤداة للحاوية 20";
      // } else if (
      //   item?.externalItemNumberId === "STORI20FD" ||
      //   item?.externalItemNumberId === "STORI40FD"
      // ) {
      //   desc = "تخزين وارد ما زاد عن 5 أيام";
      // } else if (item?.externalItemNumberId === "RENT3TON") {
      //   desc = "RENT3TON";
      // }

      return {
        desc: desc,
        date: date,
        tariff: tariff,
        days: days,
        containers: containers,
        price: price,
        total: total,
      };
    })
  : []; 

  // ============================================================================
  // PDF GENERATION FUNCTION
  // ============================================================================

  const generatePDF = (action) => {
    if (!invoice) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const formattedTime = now.toLocaleTimeString("en-US");

    const docDefinition = {
      pageSize: "A4",
      pageMargins: [20, 10, 20, 0],
      content: [
        // Header section
        getHeader(invoice, formattedDate, formattedTime),

        // Basic data section
        getBasicData(invoice),

        // Main table section
        getMainTableDefinition(items , DATA_TEXTS),

        // Customs notice section
        getCustomsNotice(invoiceType),
        // Date section
        getDateSection(invoiceType),
        // Final section
        getFinalSection(invoiceType),

        // Separator line
        // getSeparatorLine(invoiceType),

        // Summary table section
        getSummaryTableDefinition(invoice),

        // Separator line with margin
        // getSeparatorLineWithMargin(invoiceType),

        // Footer tables section
        getFooterTablesDefinition(invoice),
      ],
      defaultStyle: {
        font: "Cairo",
        lineHeight: 0.95,
      },
      styles: {
        header: { fontSize: 16, bold: true },
      },
    };

    const pdfDocGenerator = pdfMake.createPdf(docDefinition);

    // Handle different PDF actions
    if (action === "open") { pdfDocGenerator.open();
      
    } else if (action === "download") { pdfDocGenerator.download(`invoice-${invoice["Draft Nbr"]}.pdf`);
      
    } else if (action === "print") { pdfDocGenerator.print();
      
    } else { pdfDocGenerator.getBlob((blob) => { const url = URL.createObjectURL(blob); setPdfUrl(url); });        
    }
  };

  // ============================================================================
  // RENDER SECTION
  // ============================================================================

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-2/3 max-h-[90vh] overflow-auto">
        <h2 className="text-lg font-bold mb-4">{UI_TEXTS.INVOICE_PREVIEW}</h2>

        {/* Control buttons */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => generatePDF("download")}
            className="px-3 py-1 bg-green-600 text-white rounded"
          >
            {UI_TEXTS.DOWNLOAD}
          </button>
          <button
            onClick={() => generatePDF("print")}
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            {UI_TEXTS.PRINT}
          </button>
          <button
            onClick={closeModal}
            className="px-3 py-1 bg-gray-500 text-white rounded"
          >
            {UI_TEXTS.CLOSE}
          </button>
          <button
            onClick={() => generatePDF("preview")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            {UI_TEXTS.UPDATE_PREVIEW}
          </button>
        </div>

        {/* PDF preview iframe */}
        {pdfUrl ? (
          <iframe src={pdfUrl} className="w-full h-[70vh]" />
        ) : (
          <p className="text-gray-500">
            {UI_TEXTS.PREVIEW_INSTRUCTION}
          </p>
        )}
      </div>
    </div>
  );
}
