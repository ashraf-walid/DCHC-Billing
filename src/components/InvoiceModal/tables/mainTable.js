// src/components/InvoiceModal/tables/mainTable.js

import { fixRTL } from "../../../lib/utils";

export const getMainTableDefinition = (items) => {
  const fontSize = 10;
  return {
    table: {
      headerRows: 1,
      widths: [210, "auto", 110, "auto", "auto", "auto", "auto"],
      body: [
        // Header row (العناوين)
        [
          {
            text: fixRTL("الوصف"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL("تاريخ  الصرف"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL("التعريفة"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL("الأيام"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL("العدد"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL("السعر"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL("الإجمالي"),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
        ],

        // Dynamic rows based on tariff existence
        ...(items || [])
          .filter((item) => item.tariff && item.tariff.trim() !== "")
          .map((item) => [
            {
              text: fixRTL(item.desc) || "",
              alignment: "center",
              valign: "middle",
              fontSize: fontSize,
            },
            { text: item.date || "", alignment: "center", valign: "middle", fontSize: fontSize, },
            { text: item.tariff || "", alignment: "center", valign: "middle", fontSize: fontSize, },
            { text: item.days || "", alignment: "center", valign: "middle", fontSize: fontSize, },
            {
              text: item.containers || "",
              alignment: "center",
              valign: "middle",
              fontSize: fontSize,
            },
            {
              text: item.price ? item.price.toFixed(2) : "",
              alignment: "center",
              valign: "middle",
              fontSize: fontSize,
            },
            {
              text: item.total ? item.total.toFixed(2) : "",
              alignment: "center",
              valign: "middle",
              fontSize: fontSize,
            },
          ]),
      ],
    },
    layout: {
      hLineWidth: function (i, node) {
        return 1;
      }, // Horizontal line thickness
      vLineWidth: function (i, node) {
        return 1;
      }, // Vertical line thickness
      hLineColor: function (i, node) {
        return "#000";
      }, // Horizontal line color
      vLineColor: function (i, node) {
        return "#000";
      }, // Vertical line color
    },
    margin: [0, 10, 0, 0],
  };
};
