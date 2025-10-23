"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function TestPostPage() {
  // useEffect(() => {
  //   const postData = async () => {
  //     try {
  //       const res = await fetch("http://10.0.182.65:3000/api/navis-webhook", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           "SalesId":"INV-C25-8063",
  //           "InvoiceGroupNo":"645",
  //           "InvoiceIssueDate":"10/01/2025",
  //           "SalesPoolId":"EGP",
  //           "SalesUnitId":"A",
  //           "CurrencyCode":"EGP",
  //           "ExchangeRate":"48.12",
  //           "PaymTermId":"نقدي",
  //           "IsCorrectionInvoice":"0",
  //           "OriginalInvoiceId":"",
  //           "InterfaceType":"",
  //           "ShippingLineCode":"123",
  //           "ShippingLineName":"123",
  //           "ShippingAgencyCode":"456",
  //           "ShippingAgencyName":"456",
  //           "financialDimensionSegments":"GENERAL|IMPRT|CUSTMER-CASH تحصيل نقدى عملاء|YML|YM WISH|||||||||EGP",
  //           "externalCustomerNumberId":"010007000100042121000",
  //           "PaymMethod":"Cash",
  //           "SalesInvoiceLines":[
  //              {
  //                 "externalItemNumberId":"STORI20FD",
  //                 "SalesQty":"2",
  //                 "SalesPrice":"384.96",
  //                 "LineAmount":"769.92",
  //                 "LineAmountEgp":"769.92",
  //                 "LineAmountWithTax":"877.7088",
  //                 "LineAmountWithTaxEgp":"877.7088",
  //                 "TaxGroup":"14%",
  //                 "TaxValue":"107.78880000000001",
  //                 "ContainerType":"rty",
  //                 "financialDimensionSegments":"|||||20|full|2200|false|true|false||STORAGE|"
  //              },
  //              {
  //                 "externalItemNumberId":"OTSI20FD",
  //                 "SalesQty":"1",
  //                 "SalesPrice":"1203.0",
  //                 "LineAmount":"1203.0",
  //                 "LineAmountEgp":"1203.0",
  //                 "LineAmountWithTax":"1371.42",
  //                 "LineAmountWithTaxEgp":"1371.42",
  //                 "TaxGroup":"14%",
  //                 "TaxValue":"168.42000000000002",
  //                 "ContainerType":"rty",
  //                 "financialDimensionSegments":"|||||20|full|2200|false|false|true||OTHERS_SERVICES|"
  //              }
  //           ]
  //        }),
  //       });
  
  //       const data = await res.json();
  //       console.log("📺 Data in browser console:", data);
  //     } catch (err) {
  //       console.error("❌ Error sending POST:", err);
  //     }
  //   };

  //   postData();
  // }, []);

  return (
    <>
      <Link href="/invoice" className="text-blue-500 hover:text-blue-700 mt-4 text-lg font-bold underline">go to Invoice Page</Link>
      <h1>Check browser console for POST result</h1>
    </>
  );
}
