// src/components/InvoiceModal/generators/noticesGenerator.js

import { fixRTL } from "../../../lib/utils";

// Notice Text Constants
const NOTICE_TEXTS = {
  CUSTOMS_NOTICE: "لا مانع من صرف مشمول البوليصة عالية تحت الملاحظة الجمركية",
  DATE_PLACEHOLDER: "تاريخ:       /            /         ",
  FINAL: "FINAL",
};

export const getCustomsNotice = (invoiceType) => {
  if(invoiceType === 'فاتورة تحصيل نقدى صادر') {
    return {
      text: fixRTL('لا  يعتد بالفاتورة بدون ايصال السداد'),
      fontSize: 12,
      bold: true,
      alignment: "center",
      margin: [0, 40, 0, 10],
    }
  }
  return {
    text: fixRTL(NOTICE_TEXTS.CUSTOMS_NOTICE),
    fontSize: 12,
    bold: true,
    alignment: "center",
    margin: [0, 4, 0, 10],
  };
};

export const getDateSection = (invoiceType) => {
  if(invoiceType === 'فاتورة تحصيل نقدى صادر') {
    return;
  }
  return {
    text: fixRTL(NOTICE_TEXTS.DATE_PLACEHOLDER),
    fontSize: 14,
    bold: true,
    alignment: "center",
    margin: [0, 20, 0, 20],
  };
};

export const getFinalSection = (invoiceType) => {
  if(invoiceType === 'فاتورة تحصيل نقدى صادر') {
    return;
  }
  return {
    text: NOTICE_TEXTS.FINAL,
    fontSize: 14,
    bold: true,
    alignment: "center",
    margin: [0, 20, 0, 40],
  };
};

export const getSeparatorLine = (invoiceType) => {
  if(invoiceType === 'فاتورة تحصيل نقدى صادر') {
    return;
  }
  return {
    canvas: [
      { type: "line", x1: 0, y1: 0, x2: 555, y2: 0, lineWidth: 1 },
    ],
    margin: [0, 0, 0, 0],
  };
};

export const getSeparatorLineWithMargin = (invoiceType) => {
  if(invoiceType === 'فاتورة تحصيل نقدى صادر') {
    return;
  }
  return {
    canvas: [
      { type: "line", x1: 0, y1: 0, x2: 555, y2: 0, lineWidth: 1 },
    ],
    margin: [0, 10, 0, 0],
  };
};
