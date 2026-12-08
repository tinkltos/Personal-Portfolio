import type { Locale } from '../i18n';

export function formatMonthYear(dateStr: string, locale: Locale): string {
  const [year, month] = dateStr.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleDateString(locale === 'uk' ? 'uk-UA' : 'en-US', {
    month: 'short',
    year: 'numeric',
  });
}
