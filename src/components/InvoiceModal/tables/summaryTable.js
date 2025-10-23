// src/components/InvoiceModal/tables/summaryTable.js

import { fixRTL } from "../../../lib/utils";

export const getSummaryTableDefinition = (invoice) => {
  const TotalAmount = Number(invoice["Owed"]) + 5;
  return {
    table: {
      headerRows: 0, // No separate header
      widths: ["*", "auto"], // Wide first column + narrow second column for values
      body: [
        [
          {
            text: fixRTL("الصافي USD"),
            bold: true,
            alignment: "center",
            fontSize: 10,
          },
          { text: invoice["Invoice Total"], alignment: "center" },
        ],
        [
          {
            text: fixRTL("صافي  الفاتورة مقيم"),
            alignment: "center",
            fontSize: 10,
          },
          { text: invoice["Total Charges"], alignment: "center" }, 
        ],
        [
          {
            text: fixRTL("ضريبة  القيمة  المضافة EGP"),
            bold: true,
            alignment: "center",
            fontSize: 10,
          },
          { text: invoice["Taxes"], alignment: "center" },
        ],
        [
          {
            text: fixRTL(" إجمالى  الفاتورة بعد إضافة الضرائب EGP"),
            alignment: "center",
            fontSize: 10,
          },
          { text: invoice["Owed"], alignment: "center" },
        ],
        [
          {
            text: fixRTL("مقابل  طابع الشهيد"),
            bold: true,
            alignment: "center",
            fontSize: 10,
          },
          { text: "5.00", alignment: "center" },
        ],
        [
          {
            text: fixRTL("إجمالى  الفاتورة بعد إضافة الضرائب وطابع الشهيد EGP"),
            alignment: "center",
            fontSize: 10,
          },
          { text: TotalAmount, alignment: "center" },
        ],
      ],
    },
    layout: {
      hLineWidth: function () {
        return 0.5;
      },
      vLineWidth: function () {
        return 0.5;
      },
      hLineColor: function () {
        return "#aaa";
      },
      vLineColor: function () {
        return "#aaa";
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
    margin: [0, 10, 0, 0],
    absolutePosition: { x: 30, y: 640 },
  };
};

