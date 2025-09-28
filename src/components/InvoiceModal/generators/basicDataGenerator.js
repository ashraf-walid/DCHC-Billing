// src/components/InvoiceModal/generators/basicDataGenerator.js

import { fixRTL } from "../../../lib/utils";
import { INVOICE_TEXTS } from "../../../constants/invoiceTexts";

export const getBasicData = (invoice) => {
  function truncateText(text, maxLength = 100) {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  }
  
  return {
    columns: [
      // Left column - Table of items
      {
        table: {
          widths: [115, 115], // Small first column for titles + wide second column for values
          body: [
            [
              {
                text: invoice["Vessel Name"] || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(INVOICE_TEXTS.SHIP_NAME),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: fixRTL(invoice["Key"]) || "______",
                fontSize: 10,
                alignment: "right",
              },
              {
                text: fixRTL(INVOICE_TEXTS.TRIP_NUMBER),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: invoice["Vessel ATA"] || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(INVOICE_TEXTS.ARRIVAL_TIME),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: fixRTL(invoice["Key"]) || "______",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(INVOICE_TEXTS.DISBURSEMENT_DATE),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: invoice["Final_Date"] || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(INVOICE_TEXTS.ISSUE_DATE),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              {
                text: fixRTL(invoice["Key Word 2"]) || "",
                alignment: "right",
                fontSize: 10,
              },
              {
                text: fixRTL(INVOICE_TEXTS.POLICY_NUMBER),
                bold: true,
                fontSize: 10,
                alignment: "right",
              },
            ],
            [
              { text: fixRTL(invoice["Key"]) || "", alignment: "right", fontSize: 10 },
              {
                text: fixRTL(INVOICE_TEXTS.COMBINED_POLICY),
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
              `${INVOICE_TEXTS.INVOICE_NUMBER}: ${invoice["Final Nbr"] || ""} -  ${ INVOICE_TEXTS.INVOICE_NUMBER2}: ${invoice["Draft Nbr"] || ""}`
               
            ),
            alignment: "right",
            fontSize: 10,
            margin: [0, 0, 0, 5],
          },
          {
            text: fixRTL(`${INVOICE_TEXTS.OFFICE_NAME}: ${invoice["Payee"] || ""}`),
            alignment: "right",
            margin: [0, 0, 0, 5],
            fontSize: 10,
          },
          {
            text: fixRTL(`${INVOICE_TEXTS.AGENCY_NAME}: ${invoice["Key Word 3"] || ""}`),
            alignment: "right",
            margin: [0, 0, 0, 5],
            fontSize: 10,
          },
          {
            text: fixRTL(`${INVOICE_TEXTS.EXCHANGE_RATE}: ${invoice["Exchange Rate"] || "" } ${invoice["Currency"] || "" }`),
            alignment: "right",
            margin: [0, 0, 0, 5],
            fontSize: 10,
          },
          {
            text: fixRTL(
              `${INVOICE_TEXTS.CUSTOMER_NAME}: ${truncateText(invoice["Contract Customer Name"], 55) || ""}`
            ),
            alignment: "right",
            margin: [0, 0, 0, 5],
            fontSize: 10,
          },
          {
            text: fixRTL(
              `${INVOICE_TEXTS.TAX_NUMBER_LABEL}: ${invoice["Contract Customer"] || ""}`
            ),
            alignment: "right",
            margin: [0, 0, 0, 5],
            fontSize: 10,
          },
          {
            text: fixRTL(
              `${INVOICE_TEXTS.INVOICE_TYPE}: ${invoice["Invoice Type"] || ""}`
            ),
            alignment: "right",
            margin: [0, 0, 0, 5],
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
