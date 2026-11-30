export const currencyOptions = [
  { label: "Euro (EUR)", value: "EUR" },
  { label: "Dólar estadounidense (USD)", value: "USD" },
  { label: "Boliviano (BOB)", value: "BOB" },
  { label: "Libra esterlina (GBP)", value: "GBP" },
  { label: "Yen japonés (JPY)", value: "JPY" },
  { label: "Real brasileño (BRL)", value: "BRL" },
  { label: "Peso mexicano (MXN)", value: "MXN" },
  { label: "Peso argentino (ARS)", value: "ARS" },
  { label: "Peso chileno (CLP)", value: "CLP" },
  { label: "Peso colombiano (COP)", value: "COP" },
  { label: "Sol peruano (PEN)", value: "PEN" },
  { label: "Peso uruguayo (UYU)", value: "UYU" },
  { label: "Franco suizo (CHF)", value: "CHF" },
  { label: "Dólar canadiense (CAD)", value: "CAD" },
];

const currencyLocales = {
  EUR: "es-ES",
  USD: "en-US",
  BOB: "es-BO",
  GBP: "en-GB",
  JPY: "ja-JP",
  BRL: "pt-BR",
  MXN: "es-MX",
  ARS: "es-AR",
  CLP: "es-CL",
  COP: "es-CO",
  PEN: "es-PE",
  UYU: "es-UY",
  CHF: "de-CH",
  CAD: "en-CA",
};

export const getCurrencyLocale = (currency) => currencyLocales[currency] || "es-ES";

export const formatCurrency = (amount, currency = "EUR") =>
  Intl.NumberFormat(getCurrencyLocale(currency), {
    style: "currency",
    currency,
  }).format(Number(amount) || 0);