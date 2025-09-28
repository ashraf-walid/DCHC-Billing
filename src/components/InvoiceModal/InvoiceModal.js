// src/components/InvoiceModal/InvoiceModal.js

import { useState } from "react";
import pdfMake, { fonts } from "pdfmake/build/pdfmake";
import vfsFonts from "@/pdf/vfs_fonts";

// Import table generators
import { getMainTableDefinition } from "./tables/mainTable";
import { getSummaryTableDefinition } from "./tables/summaryTable";
import { getFooterTablesDefinition } from "./tables/footerTables";

// Import content generators
import { getHeader } from "./generators/headerGenerator";
import { getBillingAddress } from "./generators/billingGenerator";
import { getBasicData } from "./generators/basicDataGenerator";
import { 
  getCustomsNotice, 
  getDateSection, 
  getFinalSection, 
  getSeparatorLine, 
  getSeparatorLineWithMargin 
} from "./generators/noticesGenerator";

// Import constants
import { INVOICE_TEXTS } from "../../constants/invoiceTexts";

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
// CONSTANTS
// ============================================================================

const TEST_INVOICE = {
  desc: "خدمات   اخرى مؤداه للحاويه 40",
  date: "2025-09-15",
  tariff: "TRF-01",
  days: "3",
  containers: "2",
  price: 500,
  total: 1000,
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function InvoiceModal({ isOpen, invoice, closeModal }) {
  const [pdfUrl, setPdfUrl] = useState(null);
  
  if (!isOpen) return null;

  // ============================================================================
  // DATA PREPARATION
  // ============================================================================

  const items = [
    {
      desc: TEST_INVOICE.desc,
      date: TEST_INVOICE.date,
      tariff: TEST_INVOICE.tariff,
      days: TEST_INVOICE.days,
      containers: TEST_INVOICE.containers,
      price: TEST_INVOICE.price,
      total: TEST_INVOICE.total,
    },
  ];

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
        
        // Billing address section
        getBillingAddress(),
        
        // Basic data section
        getBasicData(invoice),
        
        // Main table section
        getMainTableDefinition(items),
        
        // Customs notice section
        getCustomsNotice(),
        
        // Date section
        getDateSection(),
        
        // Final section
        getFinalSection(),
        
        // Separator line
        getSeparatorLine(),
        
        // Summary table section
        getSummaryTableDefinition(invoice),
        
        // Separator line with margin
        getSeparatorLineWithMargin(),
        
        // Footer tables section
        getFooterTablesDefinition(invoice),
      ],
      defaultStyle: {
        font: "Cairo",
      },
      styles: {
        header: { fontSize: 16, bold: true },
      },
    };

    const pdfDocGenerator = pdfMake.createPdf(docDefinition);

    // Handle different PDF actions
    if (action === "open") {
      pdfDocGenerator.open();
    } else if (action === "download") {
      pdfDocGenerator.download(`invoice-${invoice["Draft Nbr"]}.pdf`);
    } else if (action === "print") {
      pdfDocGenerator.print();
    } else {
      pdfDocGenerator.getBlob((blob) => {
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
      });
    }
  };

  // ============================================================================
  // RENDER SECTION
  // ============================================================================

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-2/3 max-h-[90vh] overflow-auto">
        <h2 className="text-lg font-bold mb-4">{INVOICE_TEXTS.INVOICE_PREVIEW}</h2>

        {/* Control buttons */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => generatePDF("download")}
            className="px-3 py-1 bg-green-600 text-white rounded"
          >
            {INVOICE_TEXTS.DOWNLOAD}
          </button>
          <button
            onClick={() => generatePDF("print")}
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            {INVOICE_TEXTS.PRINT}
          </button>
          <button
            onClick={closeModal}
            className="px-3 py-1 bg-gray-500 text-white rounded"
          >
            {INVOICE_TEXTS.CLOSE}
          </button>
          <button
            onClick={() => generatePDF("preview")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            {INVOICE_TEXTS.UPDATE_PREVIEW}
          </button>
        </div>

        {/* PDF preview iframe */}
        {pdfUrl ? (
          <iframe src={pdfUrl} className="w-full h-[70vh]" />
        ) : (
          <p className="text-gray-500">
            {INVOICE_TEXTS.PREVIEW_INSTRUCTION}
          </p>
        )}
      </div>
    </div>
  );
}
