export const assetPath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const couple = 'Aqsa Mahreen & Mohammed Faizan Ahmed';
export const contact = { display: '+91 94407 01289', href: 'tel:+919440701289' };
export const guestbookEndpoint = process.env.NEXT_PUBLIC_GUESTBOOK_ENDPOINT?.trim() ?? 'https://formspree.io/f/mpprddgn';

export const events = [
  {
    id: 'haldi',
    title: 'Haldi & Manja',
    date: '2026-12-20',
    day: 'Sunday',
    time: 'After Maghrib',
    venue: 'Our Residence',
    city: 'Gajwel',
    map: 'https://maps.app.goo.gl/tVDVU95zP8qRsT2W8',
  },
  {
    id: 'nikah',
    title: 'Nikah Ceremony',
    date: '2026-12-21',
    day: 'Monday',
    time: 'After Isha',
    venue: 'Shobha Gardens',
    city: 'Gajwel',
    note: 'Followed by dinner',
    map: 'https://maps.app.goo.gl/wm4QL387ABqUviBG9',
  },
  {
    id: 'walima',
    title: 'Dawat-e-Walima',
    date: '2026-12-23',
    day: 'Wednesday',
    time: '9:00 PM',
    timeUtc: '2026-12-23T15:30:00Z',
    venue: 'Swagat Convention',
    city: 'Mallapur, Hyderabad',
    map: 'https://maps.app.goo.gl/gZxa1fYVApfy6jfX6',
  },
];

export const nikah = events[1];
export const nikahDayStart = `${nikah.date}T00:00:00+05:30`;
