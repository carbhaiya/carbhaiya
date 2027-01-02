// Brand hub data. All prices/dates are EXPECTED estimates from manufacturer
// statements and industry reports checked on 22 Dec 2026 (2+ sources each).
// EMI = loan of 80% of estimated on-road price (20% upfront), 5 years, 9%, on the starting expected price,
// calculated and cross-checked by Car Bhaiya.
export const UPDATED = '1 January 2027';

export interface HubCar {
  name: string; segment: string; fuel: string; price: string;
  launch: string; emi: string; line: string; post?: string; postLabel?: string;
}
export interface BrandHub {
  slug: string; brand: string; image: string; intro: string;
  seoTitle?: string; seoDescription?: string; updated?: string;
  highlights: string[]; cars: HubCar[]; verdict: string;
  faqs: { q: string; a: string }[];
}

export const BRAND_HUBS: BrandHub[] = [
  {
    slug: 'mahindra', brand: 'Mahindra', image: '/images/upcoming-mahindra-cars-2027-v2.jpg',
    seoTitle: 'Mahindra upcoming cars in 2027: Beacon unveil comes first', updated: '2 January 2027',
    seoDescription: 'Mahindra upcoming cars in 2027: Beacon unveil on 11 January, Vision S small Scorpio and Scorpio pickup. Expected prices, launch timing and EMI.',
    intro: 'Mahindra upcoming cars in 2027: six launches and updates are expected, and Mahindra has a busy year. The Beacon electric SUV is unveiled on 11 January 2027, the Vision S small Scorpio is reported for 12 February 2027, and a Scorpio pickup follows by April. Below is every big expected Mahindra launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final — Mahindra confirms them only at launch.',
    highlights: [
      'Mahindra Beacon (BE 07) EV unveil confirmed for 11 January 2027; expected price ₹25–32 lakh (reports differ). Close-up spy shots reported on 1 January show camera-based digital mirrors — see our Beacon spied-up-close post.',
      'Mahindra Vision S (small Scorpio) spied again on 31 December 2026 with an AX7L badge, brown cabin and panoramic sunroof; expected from about ₹8.5 lakh (reports differ) — see our Vision S spied-again post.',
      'Scorpio Lifestyler pickup expected by April 2027, starting below ₹19.79 lakh (Mahindra has indicated this price).',
      'Scorpio N EMI with ₹5 lakh down payment: Z6 diesel about ₹30,325/month before the January 2027 hike of up to 3.5% — see our Scorpio N EMI guide.',
    ],
    cars: [
      { name: 'Mahindra Beacon (BE 07)', segment: 'Electric SUV, 7 seats', fuel: 'Electric', price: '₹25–32 lakh (reports differ)', launch: 'Unveil 11 Jan 2027; launch in first half of 2027', emi: '₹43,593', line: 'Mahindra has named its BE 07 flagship EV the Beacon. Close-up spy shots reported on 1 January show camera-based digital mirrors and 19-inch wheels; the 28 Dec official teaser confirms soft-close doors and frameless windows. Camera mirrors are not confirmed by Mahindra.', post: '/blog/mahindra-beacon-digital-orvm-closeup-spied-india/', postLabel: 'Beacon spied up close: price and EMI' },
      { name: 'Mahindra Vision S (small Scorpio)', segment: 'Compact SUV', fuel: 'Petrol / diesel', price: 'From ₹8.5 lakh (reports differ)', launch: 'First half of 2027 (12 Feb reported)', emi: '₹16,441', line: 'A boxy sub-4-metre SUV above the XUV 3XO, first on the new NU_IQ platform, with a long 2,665mm wheelbase. Spied again on 31 Dec 2026 with an AX7L badge and panoramic sunroof.', post: '/blog/mahindra-vision-s-spied-again-ax7l-india/', postLabel: 'Read our Vision S spied-again post' },
      { name: 'Mahindra Scorpio Lifestyler', segment: 'Lifestyle pickup', fuel: 'Petrol / diesel', price: 'Below ₹19.79 lakh (start)', launch: 'By April 2027 (expected)', emi: '₹37,393', line: 'A double-cab pickup based on the Scorpio N. Mahindra has indicated it will start below ₹19.79 lakh, which no rival pickup matches.' },
      { name: 'Mahindra Scorpio N update', segment: 'SUV, 6/7 seats', fuel: 'Petrol / diesel', price: '₹14–26 lakh', launch: 'Q3 2027 (expected)', emi: '₹26,720', line: 'A mechanical update is expected, with chassis parts from the Thar Roxx. The cabin was already upgraded in the 2026 facelift.' },
      { name: 'Mahindra Vision T', segment: 'Lifestyle electric SUV', fuel: 'Electric', price: '₹12–17 lakh', launch: 'Q3 2027 (expected)', emi: '₹23,033', line: 'A rugged, Thar-style electric SUV shown as a concept. Reports differ on timing, so treat this as the least certain launch here.' },
      { name: 'Mahindra Vision SXT', segment: 'Compact lifestyle pickup', fuel: 'Petrol / diesel', price: '₹13–18 lakh', launch: 'Q4 2027 (expected)', emi: '₹24,877', line: 'A small lifestyle pickup based on the Vision S idea. Details are scarce, so this date can easily move to 2028.' },
    ],
    verdict: 'Wait if you want the Vision S — a boxy small SUV with diesel, which rivals like the Nexon and Brezza do not all offer — or a seven-seat EV like the Beacon. Buy now if you need an SUV this month: only the Beacon unveil date is firm, and January 2027 prices are already higher, so waiting can cost more. Read our January 2027 price hike guide before you decide.',
    faqs: [
      { q: 'Which Mahindra car launches first in 2027?', a: 'The Mahindra Beacon (BE 07) electric SUV is unveiled on 11 January 2027 in Udaipur. Its launch is expected in the first half of 2027. The Vision S small Scorpio is reported for 12 February 2027.' },
      { q: 'What is the expected price of the Mahindra Vision S?', a: 'Reports differ: the freshest expects a start near ₹8.5 lakh ex-showroom, others say ₹9–15 lakh or ₹10.50–17.50 lakh. At ₹8.5 lakh ex-showroom (estimated on-road ₹9,90,000), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹16,441/month. Final prices come only at launch.' },
      { q: 'Is the Mahindra Beacon a 7-seater?', a: 'The Beacon is expected to be over 4.7 metres long with three-row seating, sitting above the BE 6. Mahindra will confirm seats, battery and price at the 11 January 2027 unveil.' },
      { q: 'Are these Mahindra launch dates and prices final?', a: 'No. Only the Beacon unveil date and the Scorpio Lifestyler starting-price indication come from Mahindra. Everything else is an expected estimate from industry reports and can change.' },
      { q: 'Should I wait for the Vision S or buy an XUV 3XO now?', a: 'Wait only if you want the boxy Scorpio look, a diesel option or the extra cabin space, and you can wait till February–March 2027. If you need a car now, the XUV 3XO is already on sale and January price hikes make waiting costlier.' },
    ],
  },
  {
    slug: 'tata', brand: 'Tata', image: '/images/upcoming-tata-cars-2027-v2.jpg',
    intro: 'Tata upcoming cars in 2027: Tata Motors has one of the biggest 2027 plans in India: the Safari EV and the next-generation Nexon early in the year, Harrier and Safari facelifts after that, and the first Avinya premium EV. Below is every big expected Tata launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final.',
    highlights: [
      'Tata Safari EV launch reported 13 January 2027 in Gurugram; expected ₹22–32 lakh. Seen undisguised at a TVC shoot on 29 December 2026.',
      'Next-gen Tata Nexon expected in Q1 2027 at ₹8–17 lakh.',
      'Avinya X premium EV expected in Q3 2027 at ₹35–40 lakh, the first car of Tata\'s new premium EV brand.',
    ],
    cars: [
      { name: 'Tata Safari EV', segment: 'Electric SUV, 3 rows', fuel: 'Electric', price: '₹22–32 lakh', launch: '13 Jan 2027 (reported)', emi: '₹42,546', line: 'Tata\'s first three-row electric SUV, seen undisguised at a TVC shoot on 29 December 2026, expected with 65kWh and 75kWh battery options from the Harrier EV.', post: '/blog/tata-safari-ev-undisguised-tvc-shoot-price-india/', postLabel: 'Safari EV undisguised: price, EMI' },
      { name: 'Tata Curvv i-CNG', segment: 'Coupe SUV, 5 seats', fuel: 'Petrol + CNG', price: '₹11–13 lakh (expected)', launch: 'Early 2027 (reported)', emi: '₹21,240', line: 'Spied testing with emission kit on 31 December 2026. Twin under-floor CNG cylinders and the 1.2-litre turbo-petrol expected; Tata has confirmed no date or price.', post: '/blog/tata-curvv-icng-spied-testing-india/', postLabel: 'Curvv i-CNG spied: price, EMI' },
      { name: 'Next-gen Tata Nexon', segment: 'Compact SUV', fuel: 'Petrol / diesel / CNG', price: '₹8–17 lakh', launch: 'Q1 2027 (expected)', emi: '₹15,527', line: 'A full generation change after ten years: new design, twin screens and ADAS expected. Rivals: Venue, Sonet, Kylaq.' },
      { name: 'Next-gen Tata Nexon EV', segment: 'Compact electric SUV', fuel: 'Electric', price: '₹13–18 lakh', launch: 'Q1 2027 (expected)', emi: '₹24,877', line: 'The electric Nexon also gets a new generation, expected to sit above the Punch EV and fight the Hyundai Ioniq P.' },
      { name: 'Tata Harrier facelift', segment: 'Mid-size SUV', fuel: 'Petrol / diesel', price: '₹13.5–26 lakh', launch: 'Q2 2027 (expected)', emi: '₹25,798', line: 'A major facelift with a new cabin expected, keeping the 1.5-litre turbo-petrol and 2.0-litre diesel engines.' },
      { name: 'Tata Safari facelift', segment: 'SUV, 3 rows', fuel: 'Petrol / diesel', price: '₹14–27 lakh', launch: 'Q3 2027 (expected)', emi: '₹26,720', line: 'The petrol/diesel Safari gets the same big update as the Harrier, a few months later.' },
      { name: 'Tata Avinya X', segment: 'Premium electric SUV', fuel: 'Electric', price: '₹35–40 lakh', launch: 'Q3 2027 (expected)', emi: '₹65,430', line: 'The first car of Tata\'s premium Avinya EV brand, expected with 65–80kWh batteries. A show car is expected at the February 2027 expo.' },
    ],
    verdict: 'Wait if you want a three-row EV (Safari EV) or the new Nexon, which should be a big step over today\'s car. Buy now if you need a car this month — Tata has confirmed none of these dates, and January 2027 price hikes mean waiting can cost more. Our Tata 2027 guide explains each car in detail.',
    faqs: [
      { q: 'Which Tata car launches first in 2027?', a: 'The Safari EV is reported to launch on 13 January 2027 in Gurugram, from Tata\'s invitation. The next-generation Nexon is expected later in Q1 2027.' },
      { q: 'What is the expected price of the Tata Safari EV?', a: 'Reports now put the Safari EV at ₹22–32 lakh ex-showroom. At ₹22 lakh ex-showroom (estimated on-road ₹25.62 lakh), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹42,546/month.' },
      { q: 'What is Avinya?', a: 'Avinya is Tata\'s new premium electric car brand. Its first model, the Avinya X SUV, is expected in Q3 2027 at ₹35–40 lakh with 65–80kWh battery options.' },
      { q: 'Are these Tata prices and launch dates final?', a: 'No. Every price and date here is an expected estimate from industry reports. Tata confirms prices only at launch, and on-road price will be higher after RTO and insurance.' },
      { q: 'Should I wait for the new Nexon or buy the current one?', a: 'Wait if you can hold on till early 2027 — the new Nexon is a full generation change with ADAS expected. Buy now only if you need the car immediately at January prices.' },
    ],
  },
  {
    slug: 'hyundai', brand: 'Hyundai', image: '/images/upcoming-hyundai-cars-2027-v2.jpg',
    seoTitle: 'Hyundai upcoming cars in 2027: Bayon CNG comes first', updated: '2 January 2027',
    seoDescription: 'Hyundai upcoming cars in 2027: Bayon CNG in January, Ioniq P debut on 16 January, new Creta and Ni1i. Expected prices, launch timing and EMI.',
    intro: 'Hyundai upcoming cars in 2027: Hyundai will launch four cars in India in 2027: its first CNG mid-size SUV, a made-for-India compact electric SUV, a new-generation Creta and a new i10 hatchback. A fifth, bigger SUV — the Fortuner-rival Ni1i — was spied in India for the first time on 29 December 2026 and is expected by late 2027 or early 2028. Below is every expected Hyundai launch, with the expected price and what the EMI could look like. All prices and dates are expected unless marked confirmed.',
    highlights: [
      'Hyundai Ni1i, the Fortuner rival, spied in India for the first time on 29 December 2026; expected from about ₹27 lakh, late 2027 or early 2028.',
      'Hyundai Bayon CNG confirmed for January 2027; expected ₹11–15 lakh.',
      'Hyundai Ioniq P cabin spotted in Delhi; debut 16 January 2027 confirmed, expected ₹12–17 lakh.',
      'Third-generation Hyundai Creta expected by mid-2027 at ₹11–21 lakh, with a strong hybrid expected.',
      'New Creta Electric spied testing for the first time on 31 December 2026; 51.4 kWh expected, no launch date announced.',
    ],
    cars: [
      { name: 'Hyundai Bayon CNG', segment: 'Compact SUV', fuel: 'Petrol + CNG', price: '₹11–15 lakh', launch: 'January 2027 (confirmed by Hyundai)', emi: '₹21,190', line: 'Hyundai\'s first CNG mid-size SUV. Hyundai confirmed the January 2027 timing; the price is still an estimate.', post: '/blog/hyundai-bayon-cng-january-2027-expected-price-india/', postLabel: 'Bayon CNG price, EMI, running cost' },
      { name: 'Hyundai Ioniq P', segment: 'Compact electric SUV', fuel: 'Electric', price: '₹12–17 lakh', launch: '16 January 2027 debut (confirmed)', emi: '₹23,033', line: 'Cabin spotted in Delhi on 24 December with a big Pleos screen and Level 2 ADAS confirmed.', post: '/blog/hyundai-ioniq-p-launch-date-expected-price-specs-india/', postLabel: 'Ioniq P cabin, price, EMI' },
      { name: 'Third-gen Hyundai Creta', segment: 'Mid-size SUV', fuel: 'Petrol / diesel / hybrid', price: '₹11–21 lakh', launch: 'Q2 2027 (expected)', emi: '₹21,190', line: 'A bigger new-generation Creta with a strong hybrid expected to join petrol and diesel. Hyundai has given no date yet.' },
      { name: 'New Hyundai Creta Electric', segment: 'Mid-size electric SUV', fuel: 'Electric', price: 'From about ₹18.03 lakh (expected)', launch: 'Not announced; spied 31 Dec 2026', emi: '₹31,151', line: 'Next-generation Creta Electric spied testing for the first time in South Korea. Same 42 and 51.4 kWh batteries expected; Hyundai has confirmed no date or price.', post: '/blog/new-creta-electric-spied-first-time-india/', postLabel: 'New Creta Electric spied: price, EMI' },
      { name: 'Next-gen Hyundai i10', segment: 'Hatchback', fuel: 'Petrol / CNG', price: '₹5.8–8.5 lakh', launch: 'Q4 2027 (expected)', emi: '₹11,508', line: 'A new small hatchback to replace the Grand i10 Nios. Hyundai has confirmed the car for India; details are still scarce.' },
      { name: 'Hyundai Ni1i (Fortuner rival)', segment: 'Three-row SUV, 6/7 seats', fuel: 'Strong hybrid (expected)', price: 'From about ₹27 lakh', launch: 'Late 2027 / early 2028 (expected)', emi: '₹52,261', line: 'Spied in India for the first time on 29 December 2026. A 245hp strong hybrid is expected; Hyundai has confirmed no name, price or date.', post: '/blog/hyundai-ni1i-spied-india-first-time-price-india/', postLabel: 'Ni1i first India spy, price, EMI' },
    ],
    verdict: 'Wait if you want low running cost — the Bayon CNG in January and the Ioniq P EV are both close. Creta buyers who can wait till mid-2027 get a bigger car with a hybrid option. Buy now if you need a car this month, because January 2027 price hikes are already in effect and only the Bayon CNG timing is confirmed.',
    faqs: [
      { q: 'Which Hyundai car launches first in 2027?', a: 'The Hyundai Bayon CNG, confirmed by Hyundai for January 2027. The Ioniq P electric SUV is expected in the same quarter.' },
      { q: 'What is the expected price of the Hyundai Ioniq P?', a: 'Reports now put the Ioniq P at ₹12–17 lakh ex-showroom. At ₹12 lakh ex-showroom (estimated on-road ₹13.87 lakh), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹23,033/month.' },
      { q: 'When is the new Hyundai Creta coming?', a: 'The third-generation Creta is expected by mid-2027 (Q2) at ₹11–21 lakh, with a strong hybrid expected. Hyundai has not confirmed the date or price.' },
      { q: 'Are these Hyundai prices final?', a: 'No. Hyundai has confirmed only the Bayon CNG timing and that a new i10 is coming. All prices here are expected estimates and final prices come at launch.' },
      { q: 'Bayon CNG or Ioniq P — which should I wait for?', a: 'Pick the Bayon CNG if you drive long distances and have CNG pumps nearby. Pick the Ioniq P if you can charge at home and mostly drive in the city — running cost will be lower.' },
    ],
  },
  {
    slug: 'maruti', brand: 'Maruti Suzuki', image: '/images/upcoming-maruti-cars-2027-v2.jpg',
    intro: 'Searching for a Maruti Suzuki new car launch in 2027? Maruti Suzuki has six launches and updates expected in 2027, from a Wagon R facelift under ₹7 lakh to a new electric UV. The Grand Vitara facelift and Jimny update come first, early in the year. Below is every expected Maruti launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final.',
    highlights: [
      '2027 Brezza and Victoris booking offer ended 29 Dec 2026. Brezza ZXi+ AT ₹13.59 lakh, Victoris ZXi+ (O) MT ₹15.48 lakh; January hike up to ₹30,000 next — read our offer check.',
      'Maruti Grand Vitara facelift expected in Q1 2027 at ₹10–20 lakh;, Level 2 ADAS expected.',
      'Maruti Jimny update expected in Q1 2027 at ₹13–16 lakh.',
      'New Maruti electric UV (YMC) and Y43 small SUV expected in Q3 2027, from ₹18 lakh and ₹6.5 lakh.',
    ],
    cars: [
      { name: 'Maruti Grand Vitara facelift', segment: 'Mid-size SUV', fuel: 'Petrol / hybrid / CNG', price: '₹10–20 lakh', launch: 'Q1 2027 (expected)', emi: '₹19,181', line: 'A big update with Level 2 ADAS and a better cabin expected, to fight the Creta and Seltos better.' },
      { name: 'Maruti Jimny update', segment: 'Off-road SUV', fuel: 'Petrol', price: '₹13–16 lakh', launch: 'Q1 2027 (expected)', emi: '₹24,877', line: 'A small update with ADAS expected, based on the Jimny Nomade sold in Japan. The 1.5-litre petrol and 4x4 stay.' },
      { name: 'Maruti Wagon R facelift', segment: 'Hatchback', fuel: 'Petrol / CNG', price: '₹5.2–6.9 lakh', launch: '2027 (expected; reports differ)', emi: '₹9,449', line: 'Spied testing on 2 January 2027 with LED lights and a bigger screen reported. The cheapest launch on this page.', post: '/blog/maruti-wagonr-facelift-spied-india/', postLabel: 'WagonR facelift spied' },
      { name: 'Maruti Fronx facelift', segment: 'Compact crossover', fuel: 'Petrol / CNG / hybrid', price: '₹7–12 lakh', launch: 'Q3 2027 (expected)', emi: '₹13,701', line: 'The Fronx gets a facelift and a hybrid version is expected, which no rival in its class offers yet.' },
      { name: 'Maruti Y43 compact SUV', segment: 'Small SUV', fuel: 'Petrol / CNG', price: '₹6.5–12 lakh', launch: 'Q3 2027 (expected)', emi: '₹12,787', line: 'A new small SUV below the Brezza to take on the Tata Punch and Hyundai Exter.' },
      { name: 'Maruti electric UV (YMC)', segment: 'Electric SUV/MPV', fuel: 'Electric', price: '₹18–23 lakh', launch: 'Q3 2027 (expected)', emi: '₹34,094', line: 'Maruti\'s second EV after the e Vitara, expected with 49kWh and 61kWh batteries and three-row seating. Reports differ on body style.' },
    ],
    verdict: 'Wait if you want a Grand Vitara with ADAS or a hybrid Fronx — both fix real gaps in today\'s cars. Buy now if you need a small car this month: the Wagon R and Fronx updates are still months away, and January price hikes make waiting costlier.',
    faqs: [
      { q: 'Which Maruti car launches first in 2027?', a: 'The Grand Vitara facelift and the Jimny update are both expected in Q1 2027 (January–March). Maruti has not confirmed exact dates.' },
      { q: 'What is the cheapest upcoming Maruti car in 2027?', a: 'The Wagon R facelift, expected at ₹5.2–6.9 lakh in 2027 and spied testing on 2 January 2027. At ₹5.2 lakh ex-showroom (estimated on-road ₹5,69,000 in Delhi), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹9,449/month.' },
      { q: 'Is Maruti launching a new electric car in 2027?', a: 'Yes, a new electric UV codenamed YMC is expected in Q3 2027 at ₹18–23 lakh, based on the e Vitara with 49kWh and 61kWh battery options. Maruti has not confirmed details.' },
      { q: 'Are these Maruti prices and dates final?', a: 'No. Every price and date here is an expected estimate from industry reports. Maruti confirms prices only at launch.' },
      { q: 'Should I wait for the Grand Vitara facelift?', a: 'Wait if ADAS and a better cabin matter to you and you can hold on till early 2027. Buy now if you need the car immediately at January prices.' },
    ],
  },
  {
    slug: 'kia', brand: 'Kia', image: '/images/upcoming-kia-cars-2027-v2.jpg',
    seoTitle: 'Kia upcoming cars in 2027: new Sonet expected first', updated: '2 January 2027',
    seoDescription: 'Kia upcoming cars in 2027: new-generation Sonet, Seltos Hybrid and Carnival Hybrid. Expected launch timing, prices and EMI, with reports labelled.',
    intro: 'Kia upcoming cars in 2027: Kia India has three big launches expected in 2027: a new-generation Sonet, a Seltos Hybrid and the Carnival Hybrid, whose pre-bookings are already open. Below is every expected Kia launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected — Kia has announced none of them officially.',
    highlights: [
      'New Kia Sonet expected in Q1 2027 at ₹8.5–17 lakh. Reports differ on timing.',
      'Kia Seltos Hybrid expected in Q3 2027 at ₹20.5–25 lakh.',
      'Kia Carnival Hybrid pre-bookings open; expected around ₹65 lakh.',
    ],
    cars: [
      { name: 'Next-gen Kia Sonet', segment: 'Compact SUV', fuel: 'Petrol / diesel', price: '₹8.5–17 lakh', launch: 'Q1 2027 (expected; reports differ)', emi: '₹16,441', line: 'Kia\'s best-selling compact SUV gets a ground-up second generation. Some reports say early 2027, others late 2027 — treat the date with care.' },
      { name: 'Kia Seltos Hybrid', segment: 'Mid-size SUV', fuel: 'Strong hybrid', price: '₹20.5–25 lakh', launch: 'Q3 2027 (expected)', emi: '₹38,702', line: 'A strong-hybrid Seltos with 178hp combined in global specification, aimed at the Grand Vitara and Hyryder hybrids. Buying a Seltos now? Our January Seltos price guide has variant-wise on-road prices and EMI.', post: '/blog/kia-seltos-price-india/', postLabel: 'Kia Seltos price in January' },
      { name: 'Kia Carnival Hybrid', segment: 'Premium MPV, 7 seats', fuel: 'Strong hybrid', price: 'Around ₹65 lakh', launch: 'Early 2027; pre-bookings open', emi: '₹1,20,731', line: 'A 1.6-litre turbo-petrol strong hybrid joins the Carnival diesel, in the same top Limousine+ trim. Kia has not announced the price.' },
    ],
    verdict: 'Wait if you want a hybrid — Kia has none on sale today, and both the Seltos and Carnival hybrids arrive in 2027. For the Sonet, waiting is riskier because reports differ on timing; if you need a compact SUV now, today\'s Sonet, Nexon and Brezza are all on sale.',
    faqs: [
      { q: 'When is the new Kia Sonet launching?', a: 'Reports differ: some say Q1 2027, others late 2027. The expected price is ₹8.5–17 lakh ex-showroom. Kia has not confirmed the date, so do not plan a purchase around it yet.' },
      { q: 'What is the expected price of the Kia Seltos Hybrid?', a: 'Reports put the Seltos Hybrid at ₹20.5–25 lakh ex-showroom, expected in Q3 2027. At ₹20.5 lakh ex-showroom (estimated on-road ₹23,30,500), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹38,702/month.' },
      { q: 'Can I book the Kia Carnival Hybrid now?', a: 'Pre-bookings are reported open for the Limousine+ trim, but Kia has not announced the price or launch date. The expected price is around ₹65 lakh ex-showroom.' },
      { q: 'Are these Kia prices final?', a: 'No. Kia has announced no prices or dates for these three cars. Every figure here is an expected estimate from industry reports.' },
      { q: 'Seltos Hybrid or Grand Vitara hybrid — which to wait for?', a: 'The Grand Vitara hybrid is on sale now and cheaper. Wait for the Seltos Hybrid only if you want more power and features and can wait till late 2027.' },
    ],
  },
  {
    slug: 'mg', brand: 'MG', image: '/images/upcoming-mg-cars-2027-v2.jpg',
    seoTitle: 'MG upcoming cars in 2027: Windsor facelift leads', updated: '2 January 2027',
    seoDescription: 'MG upcoming cars in 2027: Windsor and Comet facelifts with bigger batteries, IM6 premium EV and a three-row MPV. Expected prices and EMI.',
    intro: 'MG upcoming cars in 2027: JSW MG Motor has four models expected in India in 2027: facelifts of its two best-selling EVs, the premium IM6 electric SUV, and a new three-row family vehicle. Three of them are expected in Q1 2027 itself. Below is every expected MG launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final.',
    highlights: [
      'MG Windsor facelift expected in Q1 2027 at ₹15–20 lakh;, bigger 61kWh battery expected.',
      'MG Comet facelift expected in Q1 2027 at ₹8–10 lakh;, bigger 24kWh battery expected.',
      'MG IM6 premium EV expected in Q1 2027 at ₹55–60 lakh through MG Select showrooms.',
    ],
    cars: [
      { name: 'MG Windsor facelift', segment: 'Electric crossover', fuel: 'Electric', price: '₹15–20 lakh', launch: 'Q1 2027 (expected)', emi: '₹28,563', line: 'India\'s top-selling EV gets fresh styling and a bigger 61kWh long-range battery option alongside the 52.9kWh pack.' },
      { name: 'MG Comet facelift', segment: 'City electric car', fuel: 'Electric', price: '₹8–10 lakh', launch: 'Q1 2027 (expected)', emi: '₹15,527', line: 'The tiny city EV is expected to get a bigger 24kWh battery in place of today\'s 17.3kWh, so it can go further than city runs.' },
      { name: 'MG IM6', segment: 'Premium electric SUV', fuel: 'Electric', price: '₹55–60 lakh', launch: 'Q1 2027 (expected)', emi: '₹1,02,297', line: 'MG\'s premium Select range gets a new electric SUV with a 100kWh battery expected. India specifications are not announced yet.' },
      { name: 'MG three-row MPV (Starlight 730-based)', segment: 'MPV, 3 rows', fuel: 'Electric / plug-in hybrid', price: '₹25–30 lakh', launch: 'Q3 2027 (expected, not confirmed)', emi: '₹46,997', line: 'A larger three-row family vehicle expected in EV and plug-in hybrid forms. MG has not officially confirmed this model for India.' },
    ],
    verdict: 'Wait if you are about to book a Windsor or Comet — both get bigger batteries within months, which is the one upgrade EV buyers feel every day. Buy now only if you need the car immediately, because the facelifts are expected to cost more than today\'s cars.',
    faqs: [
      { q: 'Which MG cars launch first in 2027?', a: 'The Windsor facelift, Comet facelift and IM6 are all expected in Q1 2027 (January–March). MG has not confirmed exact dates.' },
      { q: 'What is new in the MG Windsor facelift?', a: 'A bigger 61kWh battery option is expected alongside the current 52.9kWh pack, with fresh styling. Expected price is ₹15–20 lakh ex-showroom; at ₹15 lakh.' },
      { q: 'What is the expected price of the MG Comet facelift?', a: 'Reports put it at ₹8–10 lakh ex-showroom with a bigger 24kWh battery. At ₹8 lakh ex-showroom (estimated on-road ₹9,35,000), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹15,527/month.' },
      { q: 'Are these MG prices and dates final?', a: 'No. MG has not officially confirmed these timings or prices, and the three-row MPV is not confirmed for India at all. Treat every figure as an expected estimate.' },
      { q: 'Should I wait for the Windsor facelift or buy now?', a: 'Wait if range matters — the 61kWh battery is a real upgrade and the wait is only a few months. Buy now if you need the car today or a dealer offer today is bigger than the expected price rise.' },
    ],
  },
  {
    slug: 'honda', brand: 'Honda', image: '/images/upcoming-honda-cars-2027.jpg',
    seoTitle: 'Honda upcoming cars in 2027: Alpha deliveries begin', updated: '2 January 2027',
    seoDescription: 'Honda upcoming cars in 2027: Alpha EV deliveries, Prelude hybrid, Avancier SUV and a new compact SUV. Expected prices, timing and EMI.',
    intro: 'Honda upcoming cars in 2027: Honda has three launches expected in India in 2027: the Prelude hybrid coupe, the Avancier three-row hybrid SUV, and a new sub-4-metre compact SUV for the mass market. Below is every expected Honda launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected — Honda has announced none of them officially, and reports differ on prices.',
    highlights: [
      'Honda Alpha electric SUV first delivery reported 25 December 2026, ahead of January 2027 rollout; price ₹18.99–20.99 lakh, 502km claimed range — see our Alpha first delivery post.',
      'Honda Prelude hybrid coupe expected in Q2 2027 at ₹70–80 lakh. Limited CBU import.',
      'Honda Avancier three-row hybrid SUV expected in Q3 2027 at ₹55–65 lakh.',
      'New Honda compact SUV confirmed for India, expected in Q4 2027 at ₹9–14 lakh.',
      'Honda prices rise by up to ₹29,000 from 1 January 2027 (confirmed 24 December 2026); model-wise rise not out yet.',
    ],
    cars: [
      { name: 'Honda Alpha', segment: 'Electric SUV', fuel: 'Electric', price: '₹18.99–20.99 lakh', launch: 'Launched 2 Dec 2026; deliveries Jan 2027', emi: '₹32,765', line: 'Honda\'s first electric car for India, built at Tapukara. One 51.3kWh battery, 502km ARAI range, BaaS option from ₹10.89 lakh. First customer delivery reported on 25 December 2026.', post: '/blog/honda-alpha-first-delivery-price-range-india/', postLabel: 'Alpha first delivery, price, EMI' },
      { name: 'Honda Prelude', segment: 'Hybrid coupe, 2 doors', fuel: 'Strong hybrid petrol', price: '₹70–80 lakh', launch: 'Q2 2027 (expected; reports differ)', emi: '₹1,29,947', line: 'The Prelude name returns as a sleek two-door hybrid coupe, coming to India as a CBU in limited numbers. Some reports put the price lower, at ₹50–60 lakh.' },
      { name: 'Honda Avancier', segment: 'SUV, 3 rows', fuel: 'Strong hybrid petrol', price: '₹55–65 lakh', launch: 'Q3 2027 (expected; reports differ)', emi: '₹1,02,297', line: 'A three-row SUV debuting Honda\'s next-generation hybrid platform with dual-motor all-wheel drive. Other reports quote ₹30–40 lakh, so treat the price with care.' },
      { name: 'New Honda compact SUV', segment: 'Compact SUV (sub-4m)', fuel: 'Petrol', price: '₹9–14 lakh', launch: 'Q4 2027 (expected)', emi: '₹17,354', line: 'Honda has confirmed a new sub-4-metre SUV for India, filling the gap left by the WR-V. It will take on the Tata Nexon and Mahindra XUV 3XO.' },
    ],
    verdict: 'Wait only if you want the new compact SUV and can hold on till late 2027 — it is Honda\'s first real mass-market SUV in years. The Prelude and Avancier are premium imports for a small set of buyers. If you need a Honda now, the Amaze, City and Elevate are on sale, and January price hikes make waiting costlier.',
    faqs: [
      { q: 'Which Honda car launches first in 2027?', a: 'The Prelude hybrid coupe is expected first, in Q2 2027, followed by the Avancier in Q3 and the new compact SUV in Q4. Honda has confirmed only the compact SUV; the rest is reported.' },
      { q: 'What is the expected price of the new Honda compact SUV?', a: 'Reports put it at ₹9–14 lakh ex-showroom. At ₹9 lakh ex-showroom (estimated on-road ₹10,45,000), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹17,354/month.' },
      { q: 'What is the Honda Prelude?', a: 'A two-door hybrid sports coupe. It is expected in India in Q2 2027 as a limited CBU import at ₹70–80 lakh, though some reports say ₹50–60 lakh — reports differ.' },
      { q: 'Are these Honda prices and dates final?', a: 'No. Honda has officially confirmed only that a new sub-4-metre SUV is coming. Every price and date here is an expected estimate from industry reports.' },
      { q: 'Should I wait for the Honda compact SUV or buy an Elevate now?', a: 'Wait if your budget is under ₹14 lakh and you can hold on till late 2027. Buy the Elevate now if you need the bigger cabin and a car this year.' },
    ],
  },
  {
    slug: 'toyota', brand: 'Toyota', image: '/images/upcoming-toyota-cars-2027.jpg',
    seoTitle: 'Toyota upcoming cars in 2027: Taisor facelift first', updated: '2 January 2027',
    seoDescription: 'Toyota upcoming cars in 2027: Taisor and Hyryder facelifts, Hyryder 7-seater and the next-generation Fortuner. Expected prices and EMI.',
    intro: 'Toyota upcoming cars in 2027: Toyota has four launches and updates expected in India in 2027, from a Taisor facelift under ₹8 lakh to the next-generation Fortuner. Below is every expected Toyota launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected — Toyota has announced none of them officially.',
    highlights: [
      'Just launched on 22 December 2026: Innova HyCross LIMO for fleet buyers at ₹19.99 lakh.',
      'Toyota Taisor facelift expected in the first half of 2027 at ₹7.5–13 lakh.',
      'Toyota Hyryder facelift expected in 2027 at ₹11–20 lakh;, flex-fuel version reported.',
      'Next-generation Toyota Fortuner expected in the second half of 2027 from ₹40 lakh.',
    ],
    cars: [
      { name: 'Toyota Urban Cruiser Taisor facelift', segment: 'Compact SUV', fuel: 'Petrol / CNG', price: '₹7.5–13 lakh', launch: 'First half of 2027 (expected)', emi: '₹14,614', line: 'The Taisor gets its first major update, with fresh styling and features expected. It remains Toyota\'s most affordable SUV.' },
      { name: 'Toyota Urban Cruiser Hyryder facelift', segment: 'Mid-size SUV', fuel: 'Petrol / strong hybrid', price: '₹11–20 lakh', launch: '2027 (expected)', emi: '₹21,190', line: 'A mid-life update for the Hyryder, with a flex-fuel version also reported. The strong hybrid remains its biggest strength.' },
      { name: 'Toyota Hyryder 7-seater', segment: 'SUV, 3 rows', fuel: 'Petrol / strong hybrid', price: '₹21–26 lakh', launch: 'Q4 2027 (expected; reports differ)', emi: '₹39,624', line: 'A three-row version of the Hyryder is reported for late 2027. Toyota has not confirmed it, so the date can easily move.' },
      { name: 'Next-generation Toyota Fortuner', segment: 'Full-size SUV, 7 seats', fuel: 'Petrol / diesel mild-hybrid', price: '₹40 lakh onwards', launch: '2027 (expected; reports differ)', emi: '₹77,055', line: 'The Fortuner\'s first full generation change in nearly a decade, with test mules already spotted. It will rival the MG Majestor and JSW Combat.', post: '/blog/new-toyota-fortuner-2027-expected-price-india/', postLabel: 'Read our new Fortuner wait-or-buy guide' },
    ],
    verdict: 'Wait if you want the new Fortuner — a generation change after ten years is worth a few months — or a fresher Taisor. Buy now if you need a hybrid SUV this month: the Hyryder hybrid is already on sale, and January price hikes make waiting costlier.',
    faqs: [
      { q: 'Which Toyota car launches first in 2027?', a: 'The Taisor facelift is expected first, in the first half of 2027. The Hyryder facelift, Hyryder 7-seater and next-generation Fortuner follow later in the year.' },
      { q: 'What is the expected price of the next-generation Fortuner?', a: 'Reports put it from ₹40 lakh ex-showroom, launching in the second half of 2027. At ₹40 lakh ex-showroom (estimated on-road ₹44,95,000), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹74,647/month.' },
      { q: 'Is Toyota launching a 7-seater Hyryder?', a: 'Reports say a three-row Hyryder is planned for late 2027 at ₹21–26 lakh, but Toyota has not confirmed it — reports differ on timing.' },
      { q: 'Are these Toyota prices and dates final?', a: 'No. Toyota has announced none of these launches officially. Every figure here is an expected estimate from industry reports.' },
      { q: 'Should I wait for the new Fortuner or buy the current one?', a: 'Wait if you can hold on till late 2027 — the new model is a full generation change. Buy now only if you need the SUV immediately at January prices.' },
    ],
  },
  {
    slug: 'renault', brand: 'Renault', image: '/images/upcoming-renault-cars-2027.jpg',
    intro: 'Renault 2027 debuts in India: four launches are expected — the Triber Turbo CNG in January, the Bigster seven-seater SUV in Q1, then the Bridger compact SUV and Bridger Electric in Q4. Below is every expected Renault launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, and reports differ, so we label the range clearly.',
    highlights: [
      'Renault Triber Turbo CNG reported for 21 or 22 January 2027 at ₹8.65–10 lakh expected. Renault’s first factory-fitted CNG car.',
      'Renault Bigster 7-seater expected in Q1 2027 at ₹18–22 lakh. Reports differ on price.',
      'Renault Bridger compact SUV expected in Q4 2027 at ₹7–13 lakh.',
      'Renault Bridger Electric expected in Q4 2027 at ₹13.25–16.25 lakh;, 33–55kWh batteries reported.',
    ],
    cars: [
      { name: 'Renault Triber Turbo CNG (7-seater)', segment: 'MPV, 3 rows', fuel: 'Turbo-petrol + CNG', price: '₹8.65–10 lakh (expected)', launch: '21 or 22 January 2027 (reported)', emi: '₹16,715', line: 'Renault’s first factory-fitted CNG car: twin under-floor tanks, 100 PS turbo engine, manual expected. Date and price are reported, not confirmed by Renault. Full price, on-road and EMI maths in our Triber CNG post.', post: '/blog/renault-triber-turbo-cng-january-2027-india/', postLabel: 'Triber CNG price, EMI' },
      { name: 'Renault Bigster (7-seater)', segment: 'SUV, 3 rows', fuel: 'Turbo-petrol / hybrid', price: '₹18–22 lakh (reports differ)', launch: 'Q1 2027 (expected)', emi: '₹34,094', line: 'A seven-seat derivative of the new Duster, about 4.57 metres long, with 1.3-litre turbo-petrol and 1.8-litre strong-hybrid engines reported. The India name is not confirmed yet — it could keep the Duster badge. Rivals: Alcazar, Safari, XUV 7XO.' },
      { name: 'Renault Bridger', segment: 'Compact SUV (sub-4m)', fuel: 'Petrol / hybrid', price: '₹7–13 lakh', launch: 'Q4 2027 (expected)', emi: '₹13,701', line: 'A boxy sub-4-metre SUV shown as a concept in March 2026, designed and developed in India and built in Chennai, with a 1.2-litre petrol engine reported first.' },
      { name: 'Renault Bridger Electric', segment: 'Compact electric SUV (sub-4m)', fuel: 'Electric', price: '₹13.25–16.25 lakh', launch: 'Q4 2027 (expected)', emi: '₹25,338', line: 'Renault has confirmed an electric Bridger alongside petrol and hybrid versions, built in Chennai. Battery options of 33–55kWh are reported; final India specifications are not announced.' },
    ],
    verdict: 'Wait if you want a seven-seater with a strong hybrid — the Bigster is expected first, in Q1 2027, at ₹18–22 lakh. The Bridger and Bridger Electric are late-2027 cars, so do not delay a needed purchase for them. If you need a Renault now, the Duster, Kiger and Triber are on sale.',
    faqs: [
      { q: 'Which Renault car launches first in 2027?', a: 'The Triber Turbo CNG, reported for 21 or 22 January 2027 at ₹8.65–10 lakh expected, then the Bigster seven-seater in Q1 2027. The Bridger and Bridger Electric are expected in Q4 2027.' },
      { q: 'What is the expected price of the Renault Bigster?', a: 'Latest reports put the Bigster at ₹18–22 lakh ex-showroom, though some listings quote less — reports differ. At ₹18 lakh ex-showroom (estimated on-road ₹20,53,000), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹34,094/month.' },
      { q: 'When is the Renault Bridger launching?', a: 'The production Bridger is expected to debut in India by the end of 2027 (Q4), at ₹7–13 lakh expected. Renault has not confirmed the exact date.' },
      { q: 'What is the Renault Bridger Electric?', a: 'The electric version of the Bridger compact SUV, expected in Q4 2027 at ₹13.25–16.25 lakh with 33–55kWh battery options reported. Renault has confirmed an electric Bridger; final specifications are not announced.' },
      { q: 'Are these Renault prices final?', a: 'No. Renault has confirmed no prices or dates for these four cars. Every figure here is an expected estimate from industry reports.' },
    ],
  },
  {
    slug: 'nissan', brand: 'Nissan', image: '/images/upcoming-nissan-cars-2027.jpg',
    seoTitle: 'Nissan upcoming cars in 2027: Patrol bookings in January', updated: '2 January 2027',
    seoDescription: 'Nissan upcoming cars in 2027: Patrol bookings reported in January and a new 7-seater SUV expected from ₹12 lakh. Launch timing and EMI.',
    intro: 'Nissan upcoming cars in 2027: Nissan has two big launches expected in India in 2027: the flagship Patrol SUV, whose bookings are reported to open in January 2027, and a new seven-seater SUV for families. Below is every expected Nissan launch of 2027, with the expected price and what the EMI could look like. Prices are expected — Nissan has announced no final prices.',
    highlights: [
      'Nissan Patrol bookings reported to open in January 2027; expected around ₹1.80 crore, 425hp V6.',
      'New Nissan 7-seater SUV confirmed for early 2027; expected from ₹12 lakh. Reports differ on price.',
    ],
    cars: [
      { name: 'Nissan Patrol', segment: 'Luxury SUV, 7 seats', fuel: '3.5L V6 twin-turbo petrol, 425hp', price: 'Around ₹1.80 crore', launch: 'Bookings Jan 2027 (reported)', emi: '₹3,37,614', line: 'Nissan\'s flagship SUV comes to India as a fully imported CBU under the 2,500-unit quota, with 425hp and 700Nm. It will rival the Toyota Land Cruiser 300 and Land Rover Defender.', post: '/blog/nissan-patrol-india-bookings-january-2027-price-emi/', postLabel: 'Read our Patrol bookings, price and EMI guide' },
      { name: 'New Nissan 7-seater SUV', segment: 'SUV, 3 rows', fuel: 'Turbo-petrol', price: 'From ₹12 lakh (reports differ)', launch: 'Early 2027 (confirmed by Nissan)', emi: '₹23,033', line: 'Nissan has confirmed a seven-seater SUV based on the Tekton for early 2027. Reports differ widely on price — from ₹12 lakh to ₹22 lakh — so wait for the official announcement.' },
    ],
    verdict: 'Wait if you want a seven-seater SUV with Nissan\'s new design — the early-2027 launch is confirmed, only the price is not. The Patrol is for a small set of luxury buyers who want Land Cruiser size for less money. If you need a Nissan now, the Magnite, Gravite and Tekton are on sale.',
    faqs: [
      { q: 'When do Nissan Patrol bookings open in India?', a: 'Reports say bookings open in January 2027. The Patrol is a fully imported CBU with a 3.5-litre V6 twin-turbo petrol engine making 425hp, expected around ₹1.80 crore ex-showroom.' },
      { q: 'What is the expected price of the Nissan Patrol?', a: 'Around ₹1.80 crore ex-showroom. At that price (estimated on-road about ₹2.03 crore), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹3,37,614/month. Nissan has not announced the final price.' },
      { q: 'What is the new Nissan 7-seater SUV?', a: 'A three-row SUV based on the Tekton, confirmed by Nissan for early 2027. Reports differ on price, from ₹12 lakh to ₹22 lakh, so treat every figure as an estimate.' },
      { q: 'Are these Nissan prices final?', a: 'No. Nissan has confirmed the 7-seater SUV timing but no prices. The Patrol price is an industry estimate until Nissan announces it.' },
      { q: 'Patrol or Land Cruiser 300 — which should I wait for?', a: 'The Patrol is expected around ₹1.80 crore against the Land Cruiser 300 at ₹2.18 crore onwards, with similar size and power. Wait for the Patrol if that saving matters; buy the Land Cruiser if you want Toyota\'s service network today.' },
    ],
  },
  {
    slug: 'skoda', brand: 'Skoda', image: '/images/upcoming-skoda-cars-2027.jpg',
    intro: 'Skoda upcoming cars in 2027: Skoda has five launches and updates expected in India in 2027: the Superb diesel flagship, an updated Kylaq, and the Peaq, Epiq and Elroq electric SUVs. The Peaq seven-seat EV was spied in India on 24 December 2026. Below is every expected Skoda launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected unless marked confirmed, and reports differ on the EVs.',
    highlights: [
      'Skoda Superb diesel confirmed for 2027, deliveries from Q2; expected ₹50–60 lakh.',
      'Updated Skoda Kylaq expected in Q3 2027 at ₹8–13.5 lakh;, 8-speed automatic and CNG reported.',
      'Skoda Peaq 7-seat EV spied in India on 24 Dec 2026; expected Q2 2027 at ₹60–70 lakh, up to 647km claimed range. Launch not confirmed by Skoda.',
      'Skoda Epiq and Elroq electric SUVs reported for late 2027; prices unconfirmed, reports differ.',
    ],
    cars: [
      { name: 'Skoda Superb diesel (new generation)', segment: 'Premium sedan', fuel: '2.0L diesel, 150hp', price: '₹50–60 lakh', launch: 'Q1–Q2 2027 (confirmed by Skoda)', emi: '₹93,080', line: 'The fourth-generation Superb returns in top Laurin & Klement trim as a CBU import, marking Skoda\'s diesel comeback. Final price depends on India-EU trade duty clarity.' },
      { name: 'Updated Skoda Kylaq', segment: 'Compact SUV', fuel: 'Petrol / CNG (reported)', price: '₹8–13.5 lakh', launch: 'Q3 2027 (expected)', emi: '₹15,527', line: 'The Kylaq gets visual tweaks, a new 8-speed automatic in place of the 6-speed, and better AC cooling. A factory CNG version is being evaluated.' },
      { name: 'Skoda Peaq', segment: 'Flagship electric SUV, 7 seats', fuel: 'Electric, 63/91kWh (global)', price: '₹60–70 lakh (reports differ)', launch: 'Q2 2027 (expected; spied in India 24 Dec 2026)', emi: '₹1,13,092', line: 'Skoda\'s biggest EV, spied testing in India for the first time. Global car claims up to 647km range. Skoda has not confirmed the India launch or price; one report estimates ₹70–90 lakh and late 2027.', post: '/blog/skoda-peaq-spied-india-expected-price-range-emi/', postLabel: 'Peaq spied: price, range, EMI' },
      { name: 'Skoda Epiq', segment: 'Compact electric SUV', fuel: 'Electric', price: '₹21–26 lakh (reports differ)', launch: 'Q3 2027 (reported)', emi: '₹39,624', line: 'A compact electric SUV reported for India in late 2027. Some reports quote ₹15 lakh, others ₹21–26 lakh — Skoda has confirmed neither price nor date.' },
      { name: 'Skoda Elroq', segment: 'Mid-size electric SUV', fuel: 'Electric', price: '₹25–35 lakh (reports differ)', launch: 'Q3 2027 (reported)', emi: '₹46,997', line: 'A mid-size electric SUV reported for late 2027. Price estimates range from ₹25 lakh to ₹50 lakh across reports, so treat this as unconfirmed.' },
    ],
    verdict: 'Wait if you want the Superb diesel — it is confirmed and nothing else in its class offers a diesel sedan. Kylaq buyers who want an automatic or CNG should also wait for the Q3 update. The Epiq and Elroq are too unconfirmed to plan around; buy a Kushaq or Slavia now if you need a Skoda this year.',
    faqs: [
      { q: 'Which Skoda car launches first in 2027?', a: 'The new Superb diesel, confirmed by Skoda with deliveries from Q2 2027. The updated Kylaq follows in Q3, with the Epiq and Elroq EVs reported later.' },
      { q: 'What is the expected price of the Skoda Superb diesel?', a: 'Reports put it at ₹50–60 lakh ex-showroom as a CBU import. At ₹50 lakh ex-showroom (estimated on-road ₹56,05,000), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹93,080/month.' },
      { q: 'What is new in the updated Skoda Kylaq?', a: 'A new 8-speed automatic gearbox, visual tweaks and better AC cooling are expected in Q3 2027 at ₹8–13.5 lakh. A CNG version is being evaluated but not confirmed.' },
      { q: 'Are the Skoda Epiq and Elroq confirmed for India?', a: 'Not officially. Both are reported for late 2027, but price estimates differ widely between reports. Treat them as unconfirmed until Skoda announces them.' },
      { q: 'Are these Skoda prices final?', a: 'No. Skoda has confirmed only the Superb diesel launch. Every price here is an expected estimate and final prices come at launch.' },
    ],
  },
  {
    slug: 'volkswagen', brand: 'Volkswagen', image: '/images/upcoming-volkswagen-cars-2027.jpg',
    intro: 'Volkswagen has three launches expected in India in 2027: the Virtus facelift in January, a new sub-4-metre compact SUV, and possibly the ID.4 electric SUV. Below is every expected Volkswagen launch of 2027, with the expected price and what the EMI could look like. All prices are expected unless marked confirmed.',
    highlights: [
      'Volkswagen Virtus facelift deliveries start January 2027; bookings open at ₹11,000, listed ₹10.71–18.85 lakh.',
      'New Volkswagen compact SUV confirmed for 2027; expected ₹8–13.5 lakh.',
      'Volkswagen ID.4 electric SUV reported for mid-2027 at ₹50–60 lakh. Not confirmed.',
    ],
    cars: [
      { name: 'Volkswagen Virtus facelift', segment: 'Mid-size sedan', fuel: 'Petrol', price: '₹10.71–18.85 lakh', launch: 'Deliveries from January 2027; bookings open', emi: '₹20,654', line: 'Unveiled 11 December 2026 with a new 8-speed automatic, Level 2 ADAS on select top variants and a 360-degree camera. Bookings open at ₹11,000; confirm Tech/Sport prices with a dealer.', post: '/blog/volkswagen-virtus-facelift-price-emi-january-2027-delivery-india/', postLabel: 'Virtus facelift price and EMI' },
      { name: 'New Volkswagen compact SUV (Tera-based)', segment: 'Compact SUV (sub-4m)', fuel: '1.0L turbo-petrol', price: '₹8–13.5 lakh', launch: 'Q2 2027 (expected; confirmed for 2027)', emi: '₹15,527', line: 'Volkswagen has confirmed a sub-4-metre SUV for India on the Kylaq platform, with its own styling and an 8-speed automatic expected. The India name is not announced.' },
      { name: 'Volkswagen ID.4', segment: 'Electric SUV', fuel: 'Electric', price: '₹50–60 lakh (reports differ)', launch: 'Mid-2027 (reported, not confirmed)', emi: '₹93,080', line: 'Volkswagen\'s global electric SUV is reported for India in 2027 as a CBU import. The company has not confirmed the launch or price.' },
    ],
    verdict: 'Wait if you want Volkswagen\'s first mass-market SUV — the compact SUV is confirmed for 2027 and should undercut the Taigun by a good margin. Virtus buyers should book the facelift rather than the outgoing car. The ID.4 is too unconfirmed to plan around.',
    faqs: [
      { q: 'Which Volkswagen car launches first in 2027?', a: 'The Virtus facelift in January 2027 — bookings are already open at ₹11,000. The new compact SUV follows later in 2027.' },
      { q: 'What is the price of the Volkswagen Virtus facelift?', a: 'Listed prices run from ₹10,70,900 to ₹18,84,900 ex-showroom. At ₹10.71 lakh ex-showroom (estimated on-road ₹12,43,810), paying 20% of on-road upfront with a 5-year loan at 9% interest, the EMI is about ₹20,656/month.' },
      { q: 'What is the new Volkswagen compact SUV?', a: 'A sub-4-metre SUV confirmed by Volkswagen for India in 2027, based on the Skoda Kylaq platform with a 1.0-litre turbo-petrol engine. Expected price is ₹8–13.5 lakh; the name is not announced.' },
      { q: 'Is the Volkswagen ID.4 coming to India?', a: 'It is reported for mid-2027 at ₹50–60 lakh, but Volkswagen has not confirmed the India launch. Treat it as unconfirmed.' },
      { q: 'Are these Volkswagen prices final?', a: 'Virtus facelift listed prices are ₹10.71–18.85 lakh; confirm Tech/Sport variant prices with a dealer. The compact SUV and ID.4 figures are expected estimates.' },
    ],
  },
];
