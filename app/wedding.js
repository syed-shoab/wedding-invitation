export const assetPath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const groom = { name: 'Mohammed Faizan Ahmed', firstName: 'Faizan' };
export const bride = { name: 'Aqsa Mahreen', firstName: 'Aqsa' };
export const couple = `${groom.name} & ${bride.name}`;
export const familyHost = 'Md. Ali Pasha';
export const elderName = 'Mohammed Abdul Khader sahab';
export const contact = { display: '8008877225', href: 'tel:+918008877225' };
export const guestbookEndpoint = process.env.NEXT_PUBLIC_GUESTBOOK_ENDPOINT?.trim() ?? 'https://formspree.io/f/mpprddgn';

export const events = [
  {
    id: 'haldi',
    title: 'Haldi & Manja',
    date: '2026-12-20',
    day: 'Sunday',
    time: 'After Maghrib',
    location: 'Our Residence, Safia Sadan',
    map: 'https://www.google.com/maps/dir//Safia+Sadan,+4-7-7%2F70,+Street+Number+1,+Annapurna+Colony,+Nacharam,+Secunderabad,+Telangana+500076/@17.5046656,78.4662528,6644m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3bcb9972a3f69da7:0xdb0a02a7b94fc538!2m2!1d78.5570563!2d17.4281786?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 'nikah',
    title: 'Nikah Ceremony',
    date: '2026-12-21',
    day: 'Monday',
    time: 'After Isha',
    location: 'Shobha Gardens, Gajwel',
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
    location: 'Swagat Convention, Mallapur, Hyderabad',
    map: 'https://maps.app.goo.gl/gZxa1fYVApfy6jfX6',
  },
];

export const nikah = events[1];
export const nikahDayStart = `${nikah.date}T00:00:00+05:30`;
