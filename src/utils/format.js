export const formatCurrency = (num = 0) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(num);
