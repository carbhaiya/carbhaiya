// Brand hub data. All prices/dates are EXPECTED estimates from manufacturer
// statements and industry reports checked on 22 Dec 2026 (2+ sources each).
// EMI = 20% down, 5 years, 9% on the starting expected ex-showroom price,
// calculated and cross-checked by Car Bhaiya.
export const UPDATED = '22 December 2026';

export interface HubCar {
  name: string; segment: string; fuel: string; price: string;
  launch: string; emi: string; line: string; post?: string; postLabel?: string;
}
export interface BrandHub {
  slug: string; brand: string; image: string; intro: string;
  highlights: string[]; cars: HubCar[]; verdict: string;
  faqs: { q: string; a: string }[];
}

export const BRAND_HUBS: BrandHub[] = [
  {
    slug: 'mahindra', brand: 'Mahindra', image: '/images/upcoming-mahindra-cars-2027-v2.jpg',
    intro: 'Mahindra has a busy 2027. The Beacon electric SUV is unveiled on 11 January 2027, the Vision S small Scorpio is reported for 12 February 2027, and a Scorpio pickup follows by April. Below is every big expected Mahindra launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final — Mahindra confirms them only at launch.',
    highlights: [
      'Mahindra Beacon (BE 07) EV unveiled 11 January 2027; expected price ₹25–32 lakh, EMI from ₹41,517/month.',
      'Mahindra Vision S (small Scorpio) reported for 12 February 2027; expected ₹9–15 lakh, EMI from ₹14,946/month.',
      'Scorpio Lifestyler pickup expected by April 2027, starting below ₹19.79 lakh (Mahindra has indicated this price).',
    ],
    cars: [
      { name: 'Mahindra Beacon (BE 07)', segment: 'Electric SUV, 7 seats', fuel: 'Electric', price: '₹25–32 lakh', launch: 'Unveil 11 Jan 2027; launch in first half of 2027', emi: '₹41,517', line: 'Mahindra has named its BE 07 flagship EV the Beacon. It sits above the BE 6 and will take on the Tata Harrier EV.', post: '/blog/mahindra-beacon-launch-date-expected-price-specs-india/', postLabel: 'Read our Beacon launch guide' },
      { name: 'Mahindra Vision S (small Scorpio)', segment: 'Compact SUV', fuel: 'Petrol / diesel', price: '₹9–15 lakh', launch: '12 February 2027 (reported)', emi: '₹14,946', line: 'A boxy sub-4-metre SUV above the XUV 3XO, first on the new NU_IQ platform, with a long 2,665mm wheelbase for its size.', post: '/blog/mahindra-vision-s-launch-date-expected-price-specs-india/', postLabel: 'Read our Vision S launch guide' },
      { name: 'Mahindra Scorpio Lifestyler', segment: 'Lifestyle pickup', fuel: 'Petrol / diesel', price: 'Below ₹19.79 lakh (start)', launch: 'By April 2027 (expected)', emi: '₹32,865', line: 'A double-cab pickup based on the Scorpio N. Mahindra has indicated it will start below ₹19.79 lakh, which no rival pickup matches.' },
      { name: 'Mahindra Scorpio N update', segment: 'SUV, 6/7 seats', fuel: 'Petrol / diesel', price: '₹14–26 lakh', launch: 'Q3 2027 (expected)', emi: '₹23,249', line: 'A mechanical update is expected, with chassis parts from the Thar Roxx. The cabin was already upgraded in the 2026 facelift.' },
      { name: 'Mahindra Vision T', segment: 'Lifestyle electric SUV', fuel: 'Electric', price: '₹12–17 lakh', launch: 'Q3 2027 (expected)', emi: '₹19,928', line: 'A rugged, Thar-style electric SUV shown as a concept. Reports differ on timing, so treat this as the least certain launch here.' },
      { name: 'Mahindra Vision SXT', segment: 'Compact lifestyle pickup', fuel: 'Petrol / diesel', price: '₹13–18 lakh', launch: 'Q4 2027 (expected)', emi: '₹21,589', line: 'A small lifestyle pickup based on the Vision S idea. Details are scarce, so this date can easily move to 2028.' },
    ],
    verdict: 'Wait if you want the Vision S — a boxy small SUV with diesel, which rivals like the Nexon and Brezza do not all offer — or a seven-seat EV like the Beacon. Buy now if you need an SUV this month: only the Beacon unveil date is firm, and Mahindra prices usually rise in January, so waiting can cost more. Read our January 2027 price hike guide before you decide.',
    faqs: [
      { q: 'Which Mahindra car launches first in 2027?', a: 'The Mahindra Beacon (BE 07) electric SUV is unveiled on 11 January 2027 in Udaipur. Its launch is expected in the first half of 2027. The Vision S small Scorpio is reported for 12 February 2027.' },
      { q: 'What is the expected price of the Mahindra Vision S?', a: 'Reports put the Vision S at ₹9–15 lakh ex-showroom. At ₹9 lakh with 20% down payment, 5 years and 9% interest, the EMI works out to about ₹14,946/month. Final prices come only at launch.' },
      { q: 'Is the Mahindra Beacon a 7-seater?', a: 'The Beacon is expected to be over 4.7 metres long with three-row seating, sitting above the BE 6. Mahindra will confirm seats, battery and price at the 11 January 2027 unveil.' },
      { q: 'Are these Mahindra launch dates and prices final?', a: 'No. Only the Beacon unveil date and the Scorpio Lifestyler starting-price indication come from Mahindra. Everything else is an expected estimate from industry reports and can change.' },
      { q: 'Should I wait for the Vision S or buy an XUV 3XO now?', a: 'Wait only if you want the boxy Scorpio look, a diesel option or the extra cabin space, and you can wait till February–March 2027. If you need a car now, the XUV 3XO is already on sale and January price hikes make waiting costlier.' },
    ],
  },
  {
    slug: 'tata', brand: 'Tata', image: '/images/upcoming-tata-cars-2027-v2.jpg',
    intro: 'Tata Motors has one of the biggest 2027 plans in India: the Safari EV and the next-generation Nexon early in the year, Harrier and Safari facelifts after that, and the first Avinya premium EV. Below is every big expected Tata launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final.',
    highlights: [
      'Tata Safari EV expected in Q1 2027 at ₹23–32 lakh; EMI from ₹38,195/month. Tata\'s first three-row electric SUV.',
      'Next-gen Tata Nexon expected in Q1 2027 at ₹8–17 lakh; EMI from ₹13,285/month.',
      'Avinya X premium EV expected in Q3 2027 at ₹35–40 lakh, the first car of Tata\'s new premium EV brand.',
    ],
    cars: [
      { name: 'Tata Safari EV', segment: 'Electric SUV, 3 rows', fuel: 'Electric', price: '₹23–32 lakh', launch: 'Q1 2027 (expected)', emi: '₹38,195', line: 'Tata\'s first three-row electric SUV, expected with 65kWh and 75kWh battery options from the Harrier EV.', post: '/blog/upcoming-tata-cars-2027-launch-dates-expected-prices-india/', postLabel: 'Read our Tata 2027 launch guide' },
      { name: 'Next-gen Tata Nexon', segment: 'Compact SUV', fuel: 'Petrol / diesel / CNG', price: '₹8–17 lakh', launch: 'Q1 2027 (expected)', emi: '₹13,285', line: 'A full generation change after ten years: new design, twin screens and ADAS expected. Rivals: Venue, Sonet, Kylaq.' },
      { name: 'Next-gen Tata Nexon EV', segment: 'Compact electric SUV', fuel: 'Electric', price: '₹13–18 lakh', launch: 'Q1 2027 (expected)', emi: '₹21,589', line: 'The electric Nexon also gets a new generation, expected to sit above the Punch EV and fight the Hyundai Ioniq P.' },
      { name: 'Tata Harrier facelift', segment: 'Mid-size SUV', fuel: 'Petrol / diesel', price: '₹13.5–26 lakh', launch: 'Q2 2027 (expected)', emi: '₹22,419', line: 'A major facelift with a new cabin expected, keeping the 1.5-litre turbo-petrol and 2.0-litre diesel engines.' },
      { name: 'Tata Safari facelift', segment: 'SUV, 3 rows', fuel: 'Petrol / diesel', price: '₹14–27 lakh', launch: 'Q3 2027 (expected)', emi: '₹23,249', line: 'The petrol/diesel Safari gets the same big update as the Harrier, a few months later.' },
      { name: 'Tata Avinya X', segment: 'Premium electric SUV', fuel: 'Electric', price: '₹35–40 lakh', launch: 'Q3 2027 (expected)', emi: '₹58,123', line: 'The first car of Tata\'s premium Avinya EV brand, expected with 65–80kWh batteries. A show car is expected at the February 2027 expo.' },
    ],
    verdict: 'Wait if you want a three-row EV (Safari EV) or the new Nexon, which should be a big step over today\'s car. Buy now if you need a car this month — Tata has confirmed none of these dates, and January 2027 price hikes mean waiting can cost more. Our Tata 2027 guide explains each car in detail.',
    faqs: [
      { q: 'Which Tata car launches first in 2027?', a: 'The Safari EV and the next-generation Nexon are both expected in Q1 2027 (January–March). Tata has not confirmed exact dates, so the order can change.' },
      { q: 'What is the expected price of the Tata Safari EV?', a: 'Reports put the Safari EV at ₹23–32 lakh ex-showroom. At ₹23 lakh with 20% down payment, 5 years and 9% interest, the EMI is about ₹38,195/month.' },
      { q: 'What is Avinya?', a: 'Avinya is Tata\'s new premium electric car brand. Its first model, the Avinya X SUV, is expected in Q3 2027 at ₹35–40 lakh with 65–80kWh battery options.' },
      { q: 'Are these Tata prices and launch dates final?', a: 'No. Every price and date here is an expected estimate from industry reports. Tata confirms prices only at launch, and on-road price will be higher after RTO and insurance.' },
      { q: 'Should I wait for the new Nexon or buy the current one?', a: 'Wait if you can hold on till early 2027 — the new Nexon is a full generation change with ADAS expected. Buy now only if you need the car immediately or get a big December discount.' },
    ],
  },
  {
    slug: 'hyundai', brand: 'Hyundai', image: '/images/upcoming-hyundai-cars-2027-v2.jpg',
    intro: 'Hyundai will launch four cars in India in 2027: its first CNG mid-size SUV, a made-for-India compact electric SUV, a new-generation Creta and a new i10 hatchback. Below is every expected Hyundai launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected unless marked confirmed.',
    highlights: [
      'Hyundai Bayon CNG confirmed for January 2027; expected ₹11–15 lakh, EMI from ₹18,267/month.',
      'Hyundai Ioniq P compact EV expected in Q1 2027 at ₹9.79–12.99 lakh; EMI from ₹16,258/month.',
      'Third-generation Hyundai Creta expected by mid-2027 at ₹11–21 lakh, with a strong hybrid expected.',
    ],
    cars: [
      { name: 'Hyundai Bayon CNG', segment: 'Compact SUV', fuel: 'Petrol + CNG', price: '₹11–15 lakh', launch: 'January 2027 (confirmed by Hyundai)', emi: '₹18,267', line: 'Hyundai\'s first CNG mid-size SUV. Hyundai confirmed the January 2027 timing; the price is still an estimate.' },
      { name: 'Hyundai Ioniq P', segment: 'Compact electric SUV', fuel: 'Electric', price: '₹9.79–12.99 lakh', launch: 'Q1 2027 (expected)', emi: '₹16,258', line: 'Hyundai\'s made-for-India compact EV below the Creta Electric, with 42kWh and 49kWh battery options expected. The name is trademarked, not announced.' },
      { name: 'Third-gen Hyundai Creta', segment: 'Mid-size SUV', fuel: 'Petrol / diesel / hybrid', price: '₹11–21 lakh', launch: 'Q2 2027 (expected)', emi: '₹18,267', line: 'A bigger new-generation Creta with a strong hybrid expected to join petrol and diesel. Hyundai has given no date yet.' },
      { name: 'Next-gen Hyundai i10', segment: 'Hatchback', fuel: 'Petrol / CNG', price: '₹5.8–8.5 lakh', launch: 'Q4 2027 (expected)', emi: '₹9,632', line: 'A new small hatchback to replace the Grand i10 Nios. Hyundai has confirmed the car for India; details are still scarce.' },
    ],
    verdict: 'Wait if you want low running cost — the Bayon CNG in January and the Ioniq P EV are both close. Creta buyers who can wait till mid-2027 get a bigger car with a hybrid option. Buy now if you need a car this month, because January price hikes are coming and only the Bayon CNG timing is confirmed.',
    faqs: [
      { q: 'Which Hyundai car launches first in 2027?', a: 'The Hyundai Bayon CNG, confirmed by Hyundai for January 2027. The Ioniq P electric SUV is expected in the same quarter.' },
      { q: 'What is the expected price of the Hyundai Ioniq P?', a: 'Reports put the Ioniq P at ₹9.79–12.99 lakh ex-showroom. At ₹9.79 lakh with 20% down payment, 5 years and 9% interest, the EMI is about ₹16,258/month.' },
      { q: 'When is the new Hyundai Creta coming?', a: 'The third-generation Creta is expected by mid-2027 (Q2) at ₹11–21 lakh, with a strong hybrid expected. Hyundai has not confirmed the date or price.' },
      { q: 'Are these Hyundai prices final?', a: 'No. Hyundai has confirmed only the Bayon CNG timing and that a new i10 is coming. All prices here are expected estimates and final prices come at launch.' },
      { q: 'Bayon CNG or Ioniq P — which should I wait for?', a: 'Pick the Bayon CNG if you drive long distances and have CNG pumps nearby. Pick the Ioniq P if you can charge at home and mostly drive in the city — running cost will be lower.' },
    ],
  },
  {
    slug: 'maruti', brand: 'Maruti Suzuki', image: '/images/upcoming-maruti-cars-2027-v2.jpg',
    intro: 'Maruti Suzuki has six launches and updates expected in 2027, from a Wagon R facelift under ₹7 lakh to a new electric UV. The Grand Vitara facelift and Jimny update come first, early in the year. Below is every expected Maruti launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final.',
    highlights: [
      'Maruti Grand Vitara facelift expected in Q1 2027 at ₹10–20 lakh; EMI from ₹16,607/month, Level 2 ADAS expected.',
      'Maruti Jimny update expected in Q1 2027 at ₹13–16 lakh; EMI from ₹21,589/month.',
      'New Maruti electric UV (YMC) and Y43 small SUV expected in Q3 2027, from ₹18 lakh and ₹6.5 lakh.',
    ],
    cars: [
      { name: 'Maruti Grand Vitara facelift', segment: 'Mid-size SUV', fuel: 'Petrol / hybrid / CNG', price: '₹10–20 lakh', launch: 'Q1 2027 (expected)', emi: '₹16,607', line: 'A big update with Level 2 ADAS and a better cabin expected, to fight the Creta and Seltos better.' },
      { name: 'Maruti Jimny update', segment: 'Off-road SUV', fuel: 'Petrol', price: '₹13–16 lakh', launch: 'Q1 2027 (expected)', emi: '₹21,589', line: 'A small update with ADAS expected, based on the Jimny Nomade sold in Japan. The 1.5-litre petrol and 4x4 stay.' },
      { name: 'Maruti Wagon R facelift', segment: 'Hatchback', fuel: 'Petrol / CNG', price: '₹5.2–6.9 lakh', launch: 'Q3 2027 (expected)', emi: '₹8,635', line: 'India\'s favourite tall hatchback gets fresh styling and updated engines. The cheapest launch on this page.' },
      { name: 'Maruti Fronx facelift', segment: 'Compact crossover', fuel: 'Petrol / CNG / hybrid', price: '₹7–12 lakh', launch: 'Q3 2027 (expected)', emi: '₹11,625', line: 'The Fronx gets a facelift and a hybrid version is expected, which no rival in its class offers yet.' },
      { name: 'Maruti Y43 compact SUV', segment: 'Small SUV', fuel: 'Petrol / CNG', price: '₹6.5–12 lakh', launch: 'Q3 2027 (expected)', emi: '₹10,794', line: 'A new small SUV below the Brezza to take on the Tata Punch and Hyundai Exter.' },
      { name: 'Maruti electric UV (YMC)', segment: 'Electric SUV/MPV', fuel: 'Electric', price: '₹18–23 lakh', launch: 'Q3 2027 (expected)', emi: '₹29,892', line: 'Maruti\'s second EV after the e Vitara, expected with 49kWh and 61kWh batteries and three-row seating. Reports differ on body style.' },
    ],
    verdict: 'Wait if you want a Grand Vitara with ADAS or a hybrid Fronx — both fix real gaps in today\'s cars. Buy now if you need a small car this month: the Wagon R and Fronx updates are still months away, and January price hikes make waiting costlier.',
    faqs: [
      { q: 'Which Maruti car launches first in 2027?', a: 'The Grand Vitara facelift and the Jimny update are both expected in Q1 2027 (January–March). Maruti has not confirmed exact dates.' },
      { q: 'What is the cheapest upcoming Maruti car in 2027?', a: 'The Wagon R facelift, expected at ₹5.2–6.9 lakh in Q3 2027. At ₹5.2 lakh with 20% down payment, 5 years and 9% interest, the EMI is about ₹8,635/month.' },
      { q: 'Is Maruti launching a new electric car in 2027?', a: 'Yes, a new electric UV codenamed YMC is expected in Q3 2027 at ₹18–23 lakh, based on the e Vitara with 49kWh and 61kWh battery options. Maruti has not confirmed details.' },
      { q: 'Are these Maruti prices and dates final?', a: 'No. Every price and date here is an expected estimate from industry reports. Maruti confirms prices only at launch.' },
      { q: 'Should I wait for the Grand Vitara facelift?', a: 'Wait if ADAS and a better cabin matter to you and you can hold on till early 2027. Buy now if you need the car immediately or get a strong December discount on the current model.' },
    ],
  },
  {
    slug: 'kia', brand: 'Kia', image: '/images/upcoming-kia-cars-2027-v2.jpg',
    intro: 'Kia India has three big launches expected in 2027: a new-generation Sonet, a Seltos Hybrid and the Carnival Hybrid, whose pre-bookings are already open. Below is every expected Kia launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected — Kia has announced none of them officially.',
    highlights: [
      'New Kia Sonet expected in Q1 2027 at ₹8.5–17 lakh; EMI from ₹14,116/month. Reports differ on timing.',
      'Kia Seltos Hybrid expected in Q3 2027 at ₹20.5–25 lakh; EMI from ₹34,044/month.',
      'Kia Carnival Hybrid pre-bookings open; expected around ₹65 lakh, EMI from ₹1,07,943/month.',
    ],
    cars: [
      { name: 'Next-gen Kia Sonet', segment: 'Compact SUV', fuel: 'Petrol / diesel', price: '₹8.5–17 lakh', launch: 'Q1 2027 (expected; reports differ)', emi: '₹14,116', line: 'Kia\'s best-selling compact SUV gets a ground-up second generation. Some reports say early 2027, others late 2027 — treat the date with care.' },
      { name: 'Kia Seltos Hybrid', segment: 'Mid-size SUV', fuel: 'Strong hybrid', price: '₹20.5–25 lakh', launch: 'Q3 2027 (expected)', emi: '₹34,044', line: 'A strong-hybrid Seltos with 178hp combined in global specification, aimed at the Grand Vitara and Hyryder hybrids.' },
      { name: 'Kia Carnival Hybrid', segment: 'Premium MPV, 7 seats', fuel: 'Strong hybrid', price: 'Around ₹65 lakh', launch: 'Early 2027; pre-bookings open', emi: '₹1,07,943', line: 'A 1.6-litre turbo-petrol strong hybrid joins the Carnival diesel, in the same top Limousine+ trim. Kia has not announced the price.' },
    ],
    verdict: 'Wait if you want a hybrid — Kia has none on sale today, and both the Seltos and Carnival hybrids arrive in 2027. For the Sonet, waiting is riskier because reports differ on timing; if you need a compact SUV now, today\'s Sonet, Nexon and Brezza are all on sale.',
    faqs: [
      { q: 'When is the new Kia Sonet launching?', a: 'Reports differ: some say Q1 2027, others late 2027. The expected price is ₹8.5–17 lakh ex-showroom. Kia has not confirmed the date, so do not plan a purchase around it yet.' },
      { q: 'What is the expected price of the Kia Seltos Hybrid?', a: 'Reports put the Seltos Hybrid at ₹20.5–25 lakh ex-showroom, expected in Q3 2027. At ₹20.5 lakh with 20% down payment, 5 years and 9% interest, the EMI is about ₹34,044/month.' },
      { q: 'Can I book the Kia Carnival Hybrid now?', a: 'Pre-bookings are reported open for the Limousine+ trim, but Kia has not announced the price or launch date. The expected price is around ₹65 lakh ex-showroom.' },
      { q: 'Are these Kia prices final?', a: 'No. Kia has announced no prices or dates for these three cars. Every figure here is an expected estimate from industry reports.' },
      { q: 'Seltos Hybrid or Grand Vitara hybrid — which to wait for?', a: 'The Grand Vitara hybrid is on sale now and cheaper. Wait for the Seltos Hybrid only if you want more power and features and can wait till late 2027.' },
    ],
  },
  {
    slug: 'mg', brand: 'MG', image: '/images/upcoming-mg-cars-2027-v2.jpg',
    intro: 'JSW MG Motor has four models expected in India in 2027: facelifts of its two best-selling EVs, the premium IM6 electric SUV, and a new three-row family vehicle. Three of them are expected in Q1 2027 itself. Below is every expected MG launch of 2027, with the expected price and what the EMI could look like. All prices and dates are expected, not final.',
    highlights: [
      'MG Windsor facelift expected in Q1 2027 at ₹15–20 lakh; EMI from ₹24,910/month, bigger 61kWh battery expected.',
      'MG Comet facelift expected in Q1 2027 at ₹8–10 lakh; EMI from ₹13,285/month, bigger 24kWh battery expected.',
      'MG IM6 premium EV expected in Q1 2027 at ₹55–60 lakh through MG Select showrooms.',
    ],
    cars: [
      { name: 'MG Windsor facelift', segment: 'Electric crossover', fuel: 'Electric', price: '₹15–20 lakh', launch: 'Q1 2027 (expected)', emi: '₹24,910', line: 'India\'s top-selling EV gets fresh styling and a bigger 61kWh long-range battery option alongside the 52.9kWh pack.' },
      { name: 'MG Comet facelift', segment: 'City electric car', fuel: 'Electric', price: '₹8–10 lakh', launch: 'Q1 2027 (expected)', emi: '₹13,285', line: 'The tiny city EV is expected to get a bigger 24kWh battery in place of today\'s 17.3kWh, so it can go further than city runs.' },
      { name: 'MG IM6', segment: 'Premium electric SUV', fuel: 'Electric', price: '₹55–60 lakh', launch: 'Q1 2027 (expected)', emi: '₹91,337', line: 'MG\'s premium Select range gets a new electric SUV with a 100kWh battery expected. India specifications are not announced yet.' },
      { name: 'MG three-row MPV (Starlight 730-based)', segment: 'MPV, 3 rows', fuel: 'Electric / plug-in hybrid', price: '₹25–30 lakh', launch: 'Q3 2027 (expected, not confirmed)', emi: '₹41,517', line: 'A larger three-row family vehicle expected in EV and plug-in hybrid forms. MG has not officially confirmed this model for India.' },
    ],
    verdict: 'Wait if you are about to book a Windsor or Comet — both get bigger batteries within months, which is the one upgrade EV buyers feel every day. Buy now only if you need the car immediately or get a big December discount, because the facelifts are expected to cost more than today\'s cars.',
    faqs: [
      { q: 'Which MG cars launch first in 2027?', a: 'The Windsor facelift, Comet facelift and IM6 are all expected in Q1 2027 (January–March). MG has not confirmed exact dates.' },
      { q: 'What is new in the MG Windsor facelift?', a: 'A bigger 61kWh battery option is expected alongside the current 52.9kWh pack, with fresh styling. Expected price is ₹15–20 lakh ex-showroom; EMI from about ₹24,910/month at ₹15 lakh.' },
      { q: 'What is the expected price of the MG Comet facelift?', a: 'Reports put it at ₹8–10 lakh ex-showroom with a bigger 24kWh battery. At ₹8 lakh with 20% down payment, 5 years and 9% interest, the EMI is about ₹13,285/month.' },
      { q: 'Are these MG prices and dates final?', a: 'No. MG has not officially confirmed these timings or prices, and the three-row MPV is not confirmed for India at all. Treat every figure as an expected estimate.' },
      { q: 'Should I wait for the Windsor facelift or buy now?', a: 'Wait if range matters — the 61kWh battery is a real upgrade and the wait is only a few months. Buy now if you need the car today or the December discount is bigger than the expected price rise.' },
    ],
  },
];
