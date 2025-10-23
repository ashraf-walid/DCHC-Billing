// src/lib/utils.js

export function fixRTL(text) {
  if (!text) return "";
  return text.split(" ").reverse().join(" ").trim();
}


export function formatCustomDate(dateStr) {
  if (!dateStr) return "-";

  try {
    // مثال: "25-Oct-18 0851"
    const [day, mon, yearAndTime] = dateStr.split("-");
    const [yearPart, timePart] = yearAndTime.split(" ");
    const months = {
      Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
      Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
    };

    const month = months[mon] || 1;
    const year = parseInt(yearPart);
    const hours = timePart.slice(0, 2);
    const minutes = timePart.slice(2);

    // ✅ the result in the required format
    return `${day}-${month.toString().padStart(2, "0")}-${year} ${hours}:${minutes}`;
  } catch {
    return dateStr; // fallback in case of an error
  }
}

