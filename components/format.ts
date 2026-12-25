export function formatIDR(value: number) {
  const abs = Math.abs(value);
  const formatted = "Rp " + abs.toLocaleString("id-ID");
  return value < 0 ? `- ${formatted}` : formatted;
}

export function formatIDRShort(value: number) {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000_000) return `${sign}Rp ${(abs / 1_000_000_000).toFixed(1)} M`;
  if (abs >= 1_000_000) return `${sign}Rp ${(abs / 1_000_000).toFixed(1)} jt`;
  return `${sign}Rp ${abs.toLocaleString("id-ID")}`;
}

export function sum(items: { amount: number }[]) {
  return items.reduce((s, i) => s + i.amount, 0);
}
