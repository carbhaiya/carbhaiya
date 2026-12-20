export const CATEGORIES = ['Car News', 'Upcoming Cars', 'Electric Cars', 'Buying Guide', 'Car Tips'] as const;
export const categorySlug = (s: string) => s.toLowerCase().replaceAll(' ', '-');
export const CATEGORY_INFO: Record<string, string> = {
  'Car News': 'Verified car news for India — price changes, launches and policy updates, explained with what they mean for buyers.',
  'Upcoming Cars': 'Upcoming car launches in India: expected prices, waiting periods and booking guidance, clearly separated from confirmed facts.',
  'Electric Cars': 'Electric car guides for India — running costs, home charging, range and whether an EV fits your daily driving.',
  'Buying Guide': 'Step-by-step car buying guides for India: budgets, on-road prices, loans, variants and first-car decisions.',
  'Car Tips': 'Practical car ownership tips for India — insurance, maintenance, mileage and everyday driving decisions.',
};
export const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
export const fmtDateShort = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
