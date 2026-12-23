import { SupportedCurrency } from '../types';
import { CURRENCY_RATES } from '../data/destinations';

export function formatCurrency(amountUSD: number, currency: SupportedCurrency = 'USD'): string {
  const config = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const converted = Math.round(amountUSD * config.rate);

  if (currency === 'JPY') {
    return `${config.symbol}${converted.toLocaleString('ja-JP')}`;
  }

  if (currency === 'EUR') {
    return `${converted.toLocaleString('de-DE')} ${config.symbol}`;
  }

  return `${config.symbol}${converted.toLocaleString('en-US')}`;
}
