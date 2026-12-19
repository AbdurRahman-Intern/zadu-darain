/* Currencies offered in the plan builder. No prices are set: fees are quoted by the academy. */
import type { PricingCurrency } from '@/types';

export const pricingConfig: { currencies: PricingCurrency[]; defaultCurrency: string } = {
  currencies: [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'AFN', name: 'Afghan Afghani', symbol: '؋' },
    { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨' },
    { code: 'SAR', name: 'Saudi Riyal', symbol: 'ر.س' },
    { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
  ],
  defaultCurrency: 'USD',
};
