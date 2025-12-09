export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  
  export const addThousandsSeparator = (number) => {
    if (number === null || typeof number === 'undefined' || isNaN(number)) {
      return '0';
    }
  
    // Ensure it's treated as a number
    const num = Number(number);
  
    // Use the built-in toLocaleString method for reliable, locale-aware formatting.
    // We specify 'en-US' locale to ensure commas are used as separators 
    // and decimal points are used for decimals (standard for finance UIs).
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 2, // Ensure at least two decimal places are shown
      maximumFractionDigits: 2, // Limit to two decimal places
    });
  };


  // utils/helper.js
// utils/helper.js
import moment from "moment";

export const prepareIncomeBarChartData = (data = []) => {
  if (!Array.isArray(data)) return [];

  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const chartData = sortedData.map((item) => {
    const raw = item?.amount ?? "";
    const s = String(raw);
    const m = s.match(/[+-]?\d+(\.\d+)?/); // extract first numeric token
    const num = m ? Number(m[0]) : 0;

    return {
      month: moment(item?.date).format("Do MMM"),
      amount: Number.isFinite(num) ? num : 0,
      source: item?.source,
    };
  });

  return chartData;
};
