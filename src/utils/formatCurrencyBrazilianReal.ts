export function formatCurrencyBrazilianReal(number: number): string {
  const formatOptions: Intl.NumberFormatOptions = {
    minimumFractionDigits: 2,
    style: "currency",
    currency: "BRL",
  };

  return number.toLocaleString("pt-BR", formatOptions);
}
