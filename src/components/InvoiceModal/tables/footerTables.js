// src/components/InvoiceModal/tables/footerTables.js

import { fixRTL } from "../../../lib/utils";

export const getFooterTablesDefinition = (invoice) => {
  return {
    columns: [
      // Second table (2 columns x 2 rows)
      {
        width: "40%", // Takes 40% of page width
        table: {
          headerRows: 0,
          widths: ["*", "*"],
          body: [
            [
              { text: fixRTL("مدير  إدارة  المراجعة"), alignment: "center", bold: true, fontSize: 10 },
              { text: fixRTL("مراجع"), alignment: "center", bold: true, fontSize: 10 },
            ],
            [
              { text: "", alignment: "center", fontSize: 10 },
              { text: invoice["Final_User"], alignment: "center", fontSize: 10 },
            ],
          ],
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0.5,
          hLineColor: () => "#aaa",
          vLineColor: () => "#aaa",
        },
        margin: [0, 10, 0, 0],
      },
      // First table (3 columns x 2 rows)
      {
        width: "60%", // Takes 60% of page width
        table: {
          headerRows: 0,
          widths: ["*", "*", "*"],
          body: [
            [
              { text: fixRTL("مدير  الايرادات"), alignment: "center", bold: true, fontSize: 10 },
              { text: fixRTL("مراجع"), alignment: "center", bold: true, fontSize: 10 },
              { text: fixRTL("محاسب"), alignment: "center", bold: true, fontSize: 10 },
            ],
            [
              { text: "", alignment: "center", fontSize: 10 },
              { text: "", alignment: "center", fontSize: 10 },
              { text: ".", alignment: "center", fontSize: 10 },
            ],
          ],
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0.5,
          hLineColor: () => "#aaa",
          vLineColor: () => "#aaa",
        },
        margin: [0, 10, 0, 0],
        
      },
    ],
    columnGap: 20, // Distance between tables
    absolutePosition: { x: 30, y: 775 },
  };
};
