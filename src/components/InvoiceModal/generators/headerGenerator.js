// src/components/InvoiceModal/generators/headerGenerator.js

import { fixRTL } from "../../../lib/utils";
import { INVOICE_TEXTS } from "../../../constants/invoiceTexts";
import logoBase64 from "../../../assets/logoBase64";

export const getHeader = (invoice, formattedDate, formattedTime) => {
  return {
    columns: [
      // Left column (logo + tax registration)
      {
        stack: [
          logoBase64
            ? {
                image: logoBase64,
                width: 80,
                alignment: "right",
                margin: [-5, 0, 0, 0],
              }
            : {},
          {
            stack: [
              {
                stack: [
                  {
                    text: fixRTL(INVOICE_TEXTS.TAX_REGISTRATION),
                    fontSize: 11,
                    alignment: "right",
                    margin: [0, 0, 0, 0],
                  },
                  {
                    canvas: [
                      {
                        type: "line",
                        x1: 0,
                        y1: 0,
                        x2: 62,
                        y2: 0,
                        lineWidth: 0.9,
                      },
                    ],
                    alignment: "right",
                    margin: [0, 0, 0, 0],
                  },
                  {
                    text: fixRTL(INVOICE_TEXTS.TAX_NUMBER),
                    fontSize: 11,
                    alignment: "right",
                    margin: [0, 0, 0, 0],
                  },
                  {
                    canvas: [
                      {
                        type: "line",
                        x1: 0,
                        y1: 0,
                        x2: 62,
                        y2: 0,
                        lineWidth: 0.9,
                      },
                    ],
                    alignment: "right",
                  },
                ],
              },
            ],
            alignment: "right",
          },
        ],
        width: "auto",
      },

      // Middle column (company data)
      {
        stack: [
          {
            text: fixRTL(INVOICE_TEXTS.COMPANY_NAME),
            fontSize: 13,
          },
          { text: fixRTL(INVOICE_TEXTS.FREE_ZONE), fontSize: 11 },
          {
            text: fixRTL(INVOICE_TEXTS.FINANCIAL_SECTOR),
            fontSize: 12,
          },
          {
            text: fixRTL(INVOICE_TEXTS.REVENUE_DEPARTMENT),
            fontSize: 14,
            bold: true,
          },
        ],
        alignment: "center",
        margin: [0, 0, 0, 20],
        width: "*", // Takes the remaining space
      },

      // Right column (print date)
      {
        stack: [
          { text: formattedDate },
          { text: formattedTime },
          {
            text: fixRTL(`${INVOICE_TEXTS.DEPOSIT_NUMBER}: ${invoice["رقم الامانة"] || ""}`),
            fontSize: 10,
            bold: true,
          },
        ],
        alignment: "left",
        fontSize: 9,
        margin: [0, 0, 0, 0],
        width: "auto",
      },
    ],
    columnGap: 4, // Distance between columns
  };
};

