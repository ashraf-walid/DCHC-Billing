// src/components/InvoiceModal/generators/billingGenerator.js

import { fixRTL } from "../../../lib/utils";
import { INVOICE_TEXTS } from "../../../constants/invoiceTexts";

export const getBillingAddress = () => {
  return {
    columns: [
      {
        stack: [
          {
            text: fixRTL(INVOICE_TEXTS.CASH_COLLECTION_INVOICE),
            fontSize: 12,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 2],
          },
          {
            canvas: [
              {
                type: "line",
                x1: 0,
                y1: 0,
                x2: 100,
                y2: 0,
                lineWidth: 1,
              },
            ],
            alignment: "center",
          },
        ],
      },
    ],
  };
};
