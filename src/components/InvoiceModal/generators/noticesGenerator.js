// src/components/InvoiceModal/generators/noticesGenerator.js

import { fixRTL } from "../../../lib/utils";
import { INVOICE_TEXTS } from "../../../constants/invoiceTexts";

export const getCustomsNotice = () => {
  return {
    text: fixRTL(INVOICE_TEXTS.CUSTOMS_NOTICE),
    fontSize: 12,
    bold: true,
    alignment: "center",
    margin: [0, 4, 0, 10],
  };
};

export const getDateSection = () => {
  return {
    text: fixRTL(INVOICE_TEXTS.DATE_PLACEHOLDER),
    fontSize: 14,
    bold: true,
    alignment: "center",
    margin: [0, 20, 0, 20],
  };
};

export const getFinalSection = () => {
  return {
    text: INVOICE_TEXTS.FINAL,
    fontSize: 14,
    bold: true,
    alignment: "center",
    margin: [0, 20, 0, 40],
  };
};

export const getSeparatorLine = () => {
  return {
    canvas: [
      { type: "line", x1: 0, y1: 0, x2: 555, y2: 0, lineWidth: 1 },
    ],
    margin: [0, 0, 0, 0],
  };
};

export const getSeparatorLineWithMargin = () => {
  return {
    canvas: [
      { type: "line", x1: 0, y1: 0, x2: 555, y2: 0, lineWidth: 1 },
    ],
    margin: [0, 10, 0, 0],
  };
};
