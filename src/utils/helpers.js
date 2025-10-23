export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
}

export function truncate(text, length = 140) {
  if (!text) return '';
  return text.length > length ? text.slice(0, length) + '...' : text;
}
