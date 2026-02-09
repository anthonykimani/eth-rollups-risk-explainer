export function formatUsdCompact(value?: number): string {
  if (value === undefined || Number.isNaN(value)) return "-";

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  });

  return formatter.format(value);
}

export function formatPercent(value?: number): string {
  if (value === undefined || Number.isNaN(value)) return "-";

  const formatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 2,
    signDisplay: "exceptZero",
  });

  return formatter.format(value);
}
