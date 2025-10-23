// src/components/InvoiceModal/generators/headerGenerator.js

import { fixRTL } from "../../../lib/utils";
import logoBase64 from "../../../assets/logoBase64";

// Company Information Constants
const COMPANY_TEXTS = {
  COMPANY_NAME: "فرع  شركة دمياط لتداول الحاويات والبضائع",
  FREE_ZONE: "منطقة  حرة خاصة",
  FINANCIAL_SECTOR: "قطاع  الشئون المالية والإقتصادية",
  REVENUE_DEPARTMENT: "إدارة  الإيرادات",
  TAX_REGISTRATION: "تسجيـل  ضريبي",
  TAX_NUMBER: "100/221/823",
  CASH_COLLECTION_INVOICE: "فاتورة  تحصيل نقدي",
};

export const getHeader = (invoice, formattedDate, formattedTime) => {
  return {
    columns: [
      // Left column (logo + tax registration)
      {
        stack: [
          logoBase64
            ? {
              image: logoBase64,
              width: 75,
              alignment: "right",
              margin: [-5, 0, 0, 0],
            }
            : {},
          {
            stack: [
              {
                stack: [
                  {
                    text: fixRTL(COMPANY_TEXTS.TAX_REGISTRATION),
                    fontSize: 10,
                    alignment: "right",
                    margin: [0, 0, 0, 0],
                  },
                  {
                    canvas: [
                      {
                        type: "line",
                        x1: 0,
                        y1: 0,
                        x2: 58,
                        y2: 0,
                        lineWidth: 0.9,
                      },
                    ],
                    alignment: "right",
                    margin: [0, 0, 0, 0],
                  },
                  {
                    text: fixRTL(COMPANY_TEXTS.TAX_NUMBER),
                    fontSize: 10,
                    alignment: "right",
                    margin: [0, 0, 0, 0],
                  },
                  {
                    canvas: [
                      {
                        type: "line",
                        x1: 0,
                        y1: 0,
                        x2: 58,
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
            text: fixRTL(COMPANY_TEXTS.COMPANY_NAME),
            fontSize: 13,
          },
          { text: fixRTL(COMPANY_TEXTS.FREE_ZONE), fontSize: 10 },
          {
            text: fixRTL(COMPANY_TEXTS.FINANCIAL_SECTOR),
            fontSize: 11,
          },
          {
            text: fixRTL(COMPANY_TEXTS.REVENUE_DEPARTMENT),
            fontSize: 12,
          },
          {
            text: fixRTL(COMPANY_TEXTS.CASH_COLLECTION_INVOICE),
            fontSize: 11,
            bold: true,
            alignment: "center",
            margin: [0, 3, 0, -2],
          },
          {
            canvas: [
              {
                type: "line",
                x1: 0,
                y1: 0,
                x2: 95,
                y2: 0,
                lineWidth: 1,
              },
            ],
            alignment: "center",
          },
        ],
        alignment: "center",
        margin: [0, 0, 0, 0],
        width: "*", // Takes the remaining space
      },

      // Right column (print date)
      {
        stack: [
          { text: formattedDate },
          { text: formattedTime },
          {
            text: fixRTL(`رقم الأمانة: ${invoice["رقم الامانة"] || ""}`),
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

