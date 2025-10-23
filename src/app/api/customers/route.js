
// src/app/api/customers/route.js

import { NextResponse } from "next/server";
import { parseStringPromise } from "xml2js";
import { requireAuth, AuthError } from "@/lib/auth";
import fs from "fs";
import path from "path";

const logFile = path.join(process.cwd(), "NAVIS-INVOICES.json");

export async function GET(req) {
  try {
    const decoded = requireAuth(req); 
    const userDebitCode = decoded.debitCode;

    const url = `http://10.0.10.235:11080/billing/api/query?filtername=inv_int&operatorId=ISFP&complexId=EGDAM&facilityId=DPA&yardId=DPA&Debit+Code=${userDebitCode}`;

    const username = process.env.N4_API_USER || "n4billapi";
    const password = process.env.N4_API_PASS || "lookitup35";

    const basicAuth =
      "Basic " + Buffer.from(`${username}:${password}`).toString("base64");

    const res = await fetch(url, {
      headers: { Authorization: basicAuth },
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      return NextResponse.json(
        { error: "Failed to fetch from N4", details: errorText },
        { status: res.status }
      );
    }

    const xmlText = await res.text();
    const data = await parseStringPromise(xmlText, { explicitArray: false });

    const table = data["query-response"]["data-table"];
    const columns = table.columns.column;
    const rows = Array.isArray(table.rows.row) ? table.rows.row : [table.rows.row];

    const formatted = rows.map((row) => {
      const obj = {};
      columns.forEach((col, idx) => {
        obj[col] = row.field[idx] || null;
      });
      return obj;
    });

    // 🧠 Read existing file if it exists
    let logs = [];
    if (fs.existsSync(logFile)) {
      const existing = fs.readFileSync(logFile, "utf-8");
      logs = JSON.parse(existing);
    }

    // 📝 Add new request to array
    // logs.push({ formatted });

    // 📝 Merge all new invoices
    const allInvoices = [...logs, ...formatted];

    // 🧹 Remove duplicates based on "Draft Nbr"
    const uniqueInvoices = allInvoices.filter(
      (invoice, index, self) =>
        index === self.findIndex((t) => t["Draft Nbr"] === invoice["Draft Nbr"])
    );

    // 💾 Save filtered data
    fs.writeFileSync(logFile, JSON.stringify(uniqueInvoices, null, 2));

    return NextResponse.json(uniqueInvoices);


  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: "غير مصرح. الرجاء تسجيل الدخول." }, { status: 401 });
    }
    console.error("❌ [customers] Error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}




























// **********************************************************************
// const queryResponse = {
//   "data-table": {
//     filter: "INV_INT",
//     count: "3280",
//     columns: [
//       "Draft Nbr",
//       "Final Nbr",
//       "Status",
//       "Payee",
//       "Contract Customer",
//       "Invoice Type",
//       "Currency",
//       "Total Charges",
//       "Taxes",
//       "Credits",
//       "Paid",
//       "Owed",
//       "PaidInFull",
//       "Contract Customer Name",
//       "Key Word 1",
//       "Key Word 2",
//       "Key Word 3",
//       "Vessel ATA",
//       "Final_Date",
//       "Work Order",
//       "رقم الامانة",
//       "Vessel Name",
//       "Final_User",
//       "Exchange Rate",
//       "Totaltotalusad",
//       "TotalChargesusad",
//       "Debit Code",
//       "Taxesusad",
//       "Invoice Total"
//     ],
//     rows: [
//       {
//         "primary-key": "344312",
//         fields: [
//           "238816",
//           "C25-7541",
//           "Final",
//           "CASH CUSTOMER",
//           "100393357",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "11366.95",
//           "1591.373",
//           "0.0",
//           "0.0",
//           "12958.323",
//           "false",
//           "علاء محمد موسى شرف",
//           "YM WARRANTY",
//           "M232707099",
//           "YML",
//           "25-Sep-06 0000",
//           "25-Sep-25 1022",
//           "",
//           "*26/9*",
//           "YM WARRANTY",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004001400020000",
//           "",
//           "235.0"
//         ]
//       },
//       {
//         "primary-key": "344311",
//         fields: [
//           "238815",
//           "C25-7540",
//           "Final",
//           "MEDITERRANEAN SHIPPING COMPANY(تحت التسوية )",
//           "202487288",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "50038.765",
//           "7005.4271",
//           "0.0",
//           "0.0",
//           "57044.1921",
//           "false",
//           "شركه ميدتيرينيان شيبنج كومبانى مصر للوكاله البحريه",
//           "YM WIDTH",
//           "MEDUJT991182",
//           "MSC",
//           "25-Aug-24 0000",
//           "25-Sep-25 0948",
//           "",
//           "308",
//           "YM WIDTH",
//           "mmosaad",
//           "48.37",
//           "",
//           "",
//           "01000700010004214600010000",
//           "",
//           "1034.5"
//         ]
//       },
//       {
//         "primary-key": "344310",
//         fields: [
//           "238814",
//           "C25-7539",
//           "Final",
//           "ELNAGAH FOR TRANSPORT (ADEL NAGAH HEZA )",
//           "587415304",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "9480.52",
//           "1327.2728",
//           "0.0",
//           "0.0",
//           "10807.7928",
//           "false",
//           "رحاب محمد الكريدى / HR اتش ار للاستيراد والتصدير",
//           "NORDLUCHS",
//           "COSU6422740450",
//           "COS",
//           "25-Sep-17 0000",
//           "25-Sep-25 0923",
//           "",
//           "15",
//           "NORDLUCHS",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004207400010000",
//           "",
//           "196.0"
//         ]
//       },
//       {
//         "primary-key": "344309",
//         fields: [
//           "238813",
//           "C25-7538",
//           "Final",
//           "ELSALAH FOR TRANSPORT MOHAMED SALAH",
//           "726630004",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "12092.5",
//           "1692.95",
//           "0.0",
//           "0.0",
//           "13785.45",
//           "false",
//           "الصلاح للاستيراد والتصدير/محمد صلاح عبدالرحم زايد",
//           "MITO",
//           "AD2503002188",
//           "ADM",
//           "25-Sep-19 0000",
//           "25-Sep-25 0921",
//           "",
//           "14",
//           "MITO",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004204800010000",
//           "",
//           "250.0"
//         ]
//       },
//       {
//         "primary-key": "344308",
//         fields: [
//           "238812",
//           "C25-7537",
//           "Final",
//           "BEHERY FOR TRANSPORT",
//           "418739579",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "46169.165",
//           "6463.6831",
//           "0.0",
//           "0.0",
//           "52632.8481",
//           "false",
//           "اطلانتس الدوليه للاستيراد والتصدير والتجاره العامه والتوريدات - مصر",
//           "EGY SKY",
//           "256962399",
//           "MSK",
//           "25-Sep-09 0000",
//           "25-Sep-25 0920",
//           "",
//           "13",
//           "EGY SKY",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004208300010000",
//           "",
//           "954.5"
//         ]
//       },
//       {
//         "primary-key": "344307",
//         fields: [
//           "238811",
//           "C25-7536",
//           "Final",
//           "BEHERY FOR TRANSPORT",
//           "418739579",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "46169.165",
//           "6463.6831",
//           "0.0",
//           "0.0",
//           "52632.8481",
//           "false",
//           "اطلانتس الدوليه للاستيراد والتصدير والتجاره العامه والتوريدات - مصر",
//           "EGY SKY",
//           "256963173",
//           "MSK",
//           "25-Sep-09 0000",
//           "25-Sep-25 0918",
//           "",
//           "12",
//           "EGY SKY",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004208300010000",
//           "",
//           "954.5"
//         ]
//       },
//       {
//         "primary-key": "344306",
//         fields: [
//           "238810",
//           "C25-7535",
//           "Final",
//           "ALETREBE CO FOR TRANSPORT & CUSTOMS CLEARANCE",
//           "349992878",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "6795.985",
//           "951.4379",
//           "0.0",
//           "0.0",
//           "7747.4229",
//           "false",
//           "دى ان ام لغزل ونسيج وصباغه المنسوجات",
//           "NORDLUCHS",
//           "COEU9020064790",
//           "COE",
//           "25-Sep-17 0000",
//           "25-Sep-25 0917",
//           "",
//           "11",
//           "NORDLUCHS",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004207600010000",
//           "",
//           "140.5"
//         ]
//       },
//       {
//         "primary-key": "344305",
//         fields: [
//           "238809",
//           "C25-7534",
//           "Final",
//           "ALETREBE CO FOR TRANSPORT & CUSTOMS CLEARANCE",
//           "349992878",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "13591.97",
//           "1902.8758",
//           "0.0",
//           "0.0",
//           "15494.8458",
//           "false",
//           "دى ان ام لغزل ونسيج وصباغه المنسوجات",
//           "NORDLUCHS",
//           "COEU9020060310",
//           "COE",
//           "25-Sep-17 0000",
//           "25-Sep-25 0917",
//           "",
//           "10",
//           "NORDLUCHS",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004207600010000",
//           "",
//           "281.0"
//         ]
//       },
//       {
//         "primary-key": "344304",
//         fields: [
//           "238808",
//           "C25-7533",
//           "Final",
//           "ELYAMEN FOR TRANS (تحت التسوية )",
//           "658234064",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "6626.69",
//           "927.7366",
//           "0.0",
//           "0.0",
//           "7554.4266",
//           "false",
//           "الرقيه للملابس الجاهزه والمفروشات",
//           "LIANG XIANG 85",
//           "SLSNBL13601",
//           "SLS",
//           "25-Sep-11 0000",
//           "25-Sep-25 0913",
//           "",
//           "9",
//           "LIANG XIANG 85",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004215400010000",
//           "",
//           "137.0"
//         ]
//       },
//       {
//         "primary-key": "344303",
//         fields: [
//           "238807",
//           "C25-7531",
//           "Final",
//           "AMOUN2",
//           "565120735",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "2370.13",
//           "331.8182",
//           "0.0",
//           "0.0",
//           "2701.9482",
//           "false",
//           "مؤسسه الزاهد للتوريدات العموميه والتصدير",
//           "EGY SKY",
//           "256137547",
//           "MSK",
//           "25-Sep-17 0000",
//           "25-Sep-25 0912",
//           "",
//           "8",
//           "EGY SKY",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004098600010000",
//           "",
//           "49.0"
//         ]
//       },
//       {
//         "primary-key": "344302",
//         fields: [
//           "238806",
//           "C25-7529",
//           "Final",
//           "ALFATH 2 FOR TRANSPORT",
//           "200016148",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "3869.6",
//           "541.744",
//           "0.0",
//           "0.0",
//           "4411.344",
//           "false",
//           "المصريه لتصنيع وسائل النقل غبور مصر",
//           "EGY SKY",
//           "257155762",
//           "MSK",
//           "25-Sep-17 0000",
//           "25-Sep-25 0911",
//           "",
//           "7",
//           "EGY SKY",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004202000010000",
//           "",
//           "80.0"
//         ]
//       },
//       {
//         "primary-key": "344301",
//         fields: [
//           "238805",
//           "C25-7527",
//           "Final",
//           "MONTASER OFFICE FOR FOR CUSTOMS CLEARANCE (تحت التسويه)",
//           "205129757",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "30279.62",
//           "4239.1468",
//           "0.0",
//           "0.0",
//           "34518.7668",
//           "false",
//           "الدوليه للصناعات الغذائيه",
//           "EGY SKY",
//           "HLCUHAM250780169",
//           "HLC",
//           "25-Aug-18 0000",
//           "25-Sep-25 0910",
//           "",
//           "6",
//           "EGY SKY",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004212100010000",
//           "",
//           "626.0"
//         ]
//       },
//       {
//         "primary-key": "344300",
//         fields: [
//           "238804",
//           "C25-7524",
//           "Final",
//           "OCEAN NETWORK EXPRESS(EGYPT) FOR SHIPPING AGENCIES-تحت التسويه",
//           "374380139",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "1209.25",
//           "169.295",
//           "0.0",
//           "0.0",
//           "1378.545",
//           "false",
//           "اوشن نتورك اكسبريس ايجيبت للتوكيلات الملاحيه ش 0م0م",
//           "HSL NIKE",
//           "HAMF73786500",
//           "ONE",
//           "25-Sep-20 0000",
//           "25-Sep-25 0907",
//           "",
//           "211",
//           "HSL NIKE",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004213200010000",
//           "",
//           "25.0"
//         ]
//       },
//       {
//         "primary-key": "344299",
//         fields: [
//           "238803",
//           "C25-7522",
//           "Final",
//           "OCEAN NETWORK EXPRESS(EGYPT) FOR SHIPPING AGENCIES-تحت التسويه",
//           "374380139",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "1209.25",
//           "169.295",
//           "0.0",
//           "0.0",
//           "1378.545",
//           "false",
//           "اوشن نتورك اكسبريس ايجيبت للتوكيلات الملاحيه ش 0م0م",
//           "HSL NIKE",
//           "DUBF03234600",
//           "ONE",
//           "25-Sep-20 0000",
//           "25-Sep-25 0906",
//           "",
//           "210",
//           "HSL NIKE",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004213200010000",
//           "",
//           "25.0"
//         ]
//       },
//       {
//         "primary-key": "344298",
//         fields: [
//           "238802",
//           "C25-7520",
//           "Final",
//           "OCEAN NETWORK EXPRESS(EGYPT) FOR SHIPPING AGENCIES-تحت التسويه",
//           "374380139",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "23556.19",
//           "3297.8666",
//           "0.0",
//           "0.0",
//           "26854.0566",
//           "false",
//           "اوشن نتورك اكسبريس ايجيبت للتوكيلات الملاحيه ش 0م0م",
//           "YM WIDTH",
//           "NB5JIB833401",
//           "ONE",
//           "25-Aug-24 0000",
//           "25-Sep-25 0905",
//           "",
//           "209",
//           "YM WIDTH",
//           "aelhalwagy",
//           "48.37",
//           "",
//           "",
//           "01000700010004213200010000",
//           "",
//           "487.0"
//         ]
//       },
//       {
//         "primary-key": "344297",
//         fields: [
//           "238801",
//           "C25-7532",
//           "Final",
//           "MONTASER OFFICE FOR FOR CUSTOMS CLEARANCE (تحت التسويه)",
//           "205129757",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "103221.58",
//           "14451.0212",
//           "0.0",
//           "0.0",
//           "117672.6012",
//           "false",
//           "الدوليه للصناعات الغذائيه",
//           "EGY SKY",
//           "720902813",
//           "MSK",
//           "25-Jul-28 0000",
//           "25-Sep-25 0913",
//           "",
//           "5",
//           "EGY SKY",
//           "mmosaad",
//           "48.37",
//           "",
//           "",
//           "01000700010004212100010000",
//           "",
//           "2134.0"
//         ]
//       },
//       {
//         "primary-key": "344296",
//         fields: [
//           "238800",
//           "C25-7530",
//           "Final",
//           "ALHILAL COMPANY FOR TRANSPORT",
//           "100049095",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "3917.97",
//           "548.5158",
//           "0.0",
//           "0.0",
//           "4466.4858",
//           "false",
//           "احمد مرزوق وياسر مرزوق وشريكهم شركه تمكو للتجاره والتوزيع",
//           "EGY SKY",
//           "256110853",
//           "MSK",
//           "25-Sep-17 0000",
//           "25-Sep-25 0912",
//           "",
//           "4",
//           "EGY SKY",
//           "mmosaad",
//           "48.37",
//           "",
//           "",
//           "01000700010004210800010000",
//           "",
//           "81.0"
//         ]
//       },
//       {
//         "primary-key": "344295",
//         fields: [
//           "238799",
//           "C25-7528",
//           "Final",
//           "GOLDEN WOOD COMPANY",
//           "347638627",
//           "CUSTMER-CASH تحصيل نقدى عملاء بالجنيه",
//           "EGP",
//           "45951.5",
//           "6433.21",
//           "0.0",
//           "0.0",
//           "52384.71",
//           "false",
//           "العالميه للاستيراد والتصدير",
//           "MAO GANG SHANG HAI",
//           "OVPGPLPALY01378",
//           "OVP",
//           "25-Sep-21 0000",
//           "25-Sep-25 0910",
//           "",
//           "3",
//           "MAO GANG SHANG HAI",
//           "mmosaad",
//           "48.37",
//           "",
//           "",
//           "01000700010004210500010000",
//           "",
//           "950.0"
//         ]
//       }
//     ]
//   }
// };

// A helper function to convert rows to objects with descriptive keys.
// function mapRowsToObjects(data) {
//   const columns = data['data-table'].columns;
//   const rows = data['data-table'].rows;
  
//   return rows.map(row => {
//     const obj = { 'primary-key': row['primary-key'] };
//     columns.forEach((column, index) => {
//       obj[column] = row.fields[index];
//     });
//     return obj;
//   });
// }

// Example of use:
// const formattedData = mapRowsToObjects(queryResponse);
