// src/components/InvoiceModal/tables/mainTable.js

import { fixRTL } from "../../../lib/utils";

export const getMainTableDefinition = (items, DATA_TEXTS) => {
  const fontSize = 10;
  return {
    table: {
      headerRows: 1,
      widths: [210, "auto", 110, "auto", "auto", "auto", "auto"],
      body: [
        // Header row (العناوين)
        [
          {
            text: fixRTL(DATA_TEXTS.DESC),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL(DATA_TEXTS.DATE),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL(DATA_TEXTS.TARIFF),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL(DATA_TEXTS.DAYS),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL(DATA_TEXTS.CONTAINERS),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL(DATA_TEXTS.PRICE),
            bold: true,
            alignment: "center",
            valign: "middle",
            fontSize: fontSize,
          },
          {
            text: fixRTL(DATA_TEXTS.TOTAL),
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
              text: fixRTL(item.desc) || "", alignment: "center", valign: "middle", fontSize: fontSize,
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
              text: item.price ? item.price : "",
              alignment: "center",
              valign: "middle",
              fontSize: fontSize,
            },
            {
              text: item.total ? item.total : "",
              alignment: "center",
              valign: "middle",
              fontSize: fontSize,
            },
          ]),
      ],
    },
    layout: {
      hLineWidth: function (i, node) {
        return 0.8;
      }, // Horizontal line thickness
      vLineWidth: function (i, node) {
        return 0.8;
      }, // Vertical line thickness
      hLineColor: function (i, node) {
        return "#000";
      }, // Horizontal line color
      vLineColor: function (i, node) {
        return "#000";
      }, // Vertical line color
    },
    margin: [0, 4, 0, 0],
  };
};
