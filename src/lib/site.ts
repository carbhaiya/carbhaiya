export const CATEGORIES = ['Car News', 'Upcoming Cars', 'Electric Cars', 'Buying Guide', 'Car Tips'] as const;
export const categorySlug = (s: string) => s.toLowerCase().replaceAll(' ', '-');
// Upcoming Cars ka ek hi owner hub hai — category URL hub par 301 redirect hota hai (1 Jan 2027)
export const categoryUrl = (s: string) => s === 'Upcoming Cars' ? '/upcoming-cars/' : `/category/${categorySlug(s)}/`;
export const CATEGORY_INFO: Record<string, string> = {
  'Car News': 'Verified car news for India — price changes, launches and policy updates, explained with what they mean for buyers.',
  'Upcoming Cars': 'Upcoming car launches in India: expected prices, waiting periods and booking guidance, clearly separated from confirmed facts.',
  'Electric Cars': 'Electric car guides for India — running costs, home charging, range and whether an EV fits your daily driving.',
  'Buying Guide': 'Step-by-step car buying guides for India: budgets, on-road prices, loans, variants and first-car decisions.',
  'Car Tips': 'Practical car ownership tips for India — insurance, maintenance, mileage and everyday driving decisions.',
};
export const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
// Discover/News freshness: byline mein date ke saath IST time bhi (26 Dec 2026 audit)
export const fmtDateTimeIST = (d: Date) => d.toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }) + ' IST';
export const fmtDateShort = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
