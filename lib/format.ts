export function formatPrice(cents, currency, locale = 'zh-CN') {
  const amount = cents / 100;
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}
