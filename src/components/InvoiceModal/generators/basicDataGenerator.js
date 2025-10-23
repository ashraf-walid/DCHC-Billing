// src/components/InvoiceModal/generators/basicDataGenerator.js

import { fixRTL } from "../../../lib/utils";
import { formatCustomDate } from "../../../lib/utils";

// Basic Data Text Constants
const BASIC_DATA_TEXTS = {
  SHIP_NAME: "اسم  السفينة",
  TRIP_NUMBER: "رقم  الرحلة",
  ARRIVAL_TIME: "ميعاد  الوصول",
  DISBURSEMENT_DATE: "تاريخ  الصرف",
  ISSUE_DATE: "تاريخ  الاصدار",
  POLICY_NUMBER: "رقم  الحجز",
  COMBINED_POLICY: "",
  INVOICE_NUMBER: "رقم  الفاينل",
  INVOICE_NUMBER2: "رقم  الدرافت",
  OFFICE_NAME: "اسم  المكتب",
  AGENCY_NAME: "اسم  التوكيل",
  EXCHANGE_RATE: "سعر  الصرف",
  CUSTOMER_NAME: "اسم  العميل",
  TAX_NUMBER_LABEL: "الرقم  الضريبي",
  INVOICE_TYPE: "نوع الفاتورة",
};

export const getBasicData = (invoice) => {
  function truncateText(text, maxLength = 100) {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  }

  if (invoice['Invoice Type'] === 'فاتورة تحصيل نقدى صادر') {
    BASIC_DATA_TEXTS.POLICY_NUMBER = "رقم  الحجز";
    BASIC_DATA_TEXTS.COMBINED_POLICY = "";
  }
  
  if (invoice['Invoice Type'] === 'CUSTMER-CASH تحصيل نقدى عملاء بالجنيه') {
    BASIC_DATA_TEXTS.POLICY_NUMBER = "رقم  البوليصة";
    BASIC_DATA_TEXTS.COMBINED_POLICY = "بوليصة  مجمعة";
  }

  const safe = (value) => (value !== undefined && value !== null ? value : "");

  return {
    columns: [
      // Left column - Table of items
      {
        table: {
          widths: [115, 115], // Small first column for titles + wide second column for values
          body: [
            [
              {
                text: safe(invoice["Vessel Name"]),
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(BASIC_DATA_TEXTS.SHIP_NAME),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: safe(invoice["Key"]) || "",
                fontSize: 10,
                alignment: "right",
              },
              {
                text: fixRTL(BASIC_DATA_TEXTS.TRIP_NUMBER),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: safe(formatCustomDate(invoice["Vessel ATA"])),
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(BASIC_DATA_TEXTS.ARRIVAL_TIME),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: fixRTL(safe(invoice?.details?.DisbursementDate)) || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(BASIC_DATA_TEXTS.DISBURSEMENT_DATE),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: fixRTL(safe(formatCustomDate(invoice?.details?.InvoiceIssueDate))) || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(BASIC_DATA_TEXTS.ISSUE_DATE),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: fixRTL(safe(invoice["Key Word 2"])) || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(BASIC_DATA_TEXTS.POLICY_NUMBER),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              { text: fixRTL(safe(invoice["Key"])) || "", alignment: "right", fontSize: 10 },
              {
                text: fixRTL(BASIC_DATA_TEXTS.COMBINED_POLICY),
                fontSize: 10,
                bold: true,
                alignment: "right",
              },
            ],
          ],
        },
        layout: {
          hLineWidth: function (i, node) {
            return 0.5; // Horizontal line thickness
          },
          vLineWidth: function () {
            return 0; // No vertical lines
          },
          hLineColor: function (i, node) {
            return "#aaa"; // Horizontal line color
          },
          paddingLeft: function () {
            return 5;
          },
          paddingRight: function () {
            return 5;
          },
          paddingTop: function () {
            return 0;
          },
          paddingBottom: function () {
            return 0;
          },
        },
        margin: [0, 20, 0, 0],
      },

      // Right column
      {
        stack: [
          {
            text: fixRTL(
              `${BASIC_DATA_TEXTS.INVOICE_NUMBER}: ${invoice["Final Nbr"] || ""} -  ${ BASIC_DATA_TEXTS.INVOICE_NUMBER2}: ${invoice["Draft Nbr"] || ""}`
               
            ),
            alignment: "right",
            fontSize: 10,
            margin: [0, 0, 0, 2],
          },
          {
            text: fixRTL(`${BASIC_DATA_TEXTS.OFFICE_NAME}: ${invoice["Payee"] || ""}`),
            alignment: "right",
            margin: [0, 0, 0, 2],
            fontSize: 10,
          },
          {
            text: fixRTL(`${BASIC_DATA_TEXTS.AGENCY_NAME}: ${invoice["Key Word 3"] || ""}`),
            alignment: "right",
            margin: [0, 0, 0, 2],
            fontSize: 10,
          },
          {
            text: fixRTL(`${BASIC_DATA_TEXTS.EXCHANGE_RATE}: ${invoice["Exchange Rate"] || "" } ${invoice["Currency"] || "" }`),
            alignment: "right",
            margin: [0, 0, 0, 2],
            fontSize: 10,
          },
          {
            text: fixRTL(
              `${BASIC_DATA_TEXTS.CUSTOMER_NAME}: ${truncateText(invoice["Contract Customer Name"], 55) || ""}`
            ),
            alignment: "right",
            margin: [0, 0, 0, 2],
            fontSize: 10,
          },
          {
            text: fixRTL(
              `${BASIC_DATA_TEXTS.TAX_NUMBER_LABEL}: ${invoice["Contract Customer"] || ""}`
            ),
            alignment: "right",
            margin: [0, 0, 0, 2],
            fontSize: 10,
          },
          {
            text: fixRTL(
              `${BASIC_DATA_TEXTS.INVOICE_TYPE}: ${invoice["Invoice Type"] || ""}`
            ),
            alignment: "right",
            margin: [0, 0, 0, 2],
            fontSize: 10,
          },
        ],
        width: "auto",
        margin: [0, 10, 0, 0],
      },
    ],
    columnGap: 4,
  };
};
