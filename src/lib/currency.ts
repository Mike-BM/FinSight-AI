// Currency configuration for African markets
export const CURRENCY_CONFIG = {
  KES: { symbol: 'KSh', code: 'KES', locale: 'en-KE', decimals: 0 },
  NGN: { symbol: '₦', code: 'NGN', locale: 'en-NG', decimals: 0 },
  TZS: { symbol: 'TSh', code: 'TZS', locale: 'en-TZ', decimals: 0 },
  UGX: { symbol: 'USh', code: 'UGX', locale: 'en-UG', decimals: 0 },
  USD: { symbol: '$', code: 'USD', locale: 'en-US', decimals: 2 },
};

export function formatCurrency(amount: number, currency: string = 'KES'): string {
  const config = CURRENCY_CONFIG[currency as keyof typeof CURRENCY_CONFIG] || CURRENCY_CONFIG.KES;
  
  // Format with proper locale
  const formatted = new Intl.NumberFormat(config.locale, {
    minimumFractionDigits: config.decimals,
    maximumFractionDigits: config.decimals,
  }).format(Math.abs(amount));
  
  return `${config.symbol} ${formatted}`;
}

export function formatCurrencyCompact(amount: number, currency: string = 'KES'): string {
  const config = CURRENCY_CONFIG[currency as keyof typeof CURRENCY_CONFIG] || CURRENCY_CONFIG.KES;
  
  const absAmount = Math.abs(amount);
  let value: number;
  let suffix: string;
  
  if (absAmount >= 1000000) {
    value = absAmount / 1000000;
    suffix = 'M';
  } else if (absAmount >= 1000) {
    value = absAmount / 1000;
    suffix = 'k';
  } else {
    return formatCurrency(amount, currency);
  }
  
  return `${config.symbol} ${value.toFixed(1)}${suffix}`;
}
