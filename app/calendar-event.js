import { couple } from './wedding';

export function calendarDateTime(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function eventCalendarDetails(event) {
  return {
    title: `${event.title} | ${couple}`,
    location: `${event.venue}, ${event.city}`,
    description: [event.time, event.note, `Directions: ${event.map}`].filter(Boolean).join('\n'),
  };
}

export function googleCalendarUrl(event) {
  const { title, location, description } = eventCalendarDetails(event);
  const parameters = new URLSearchParams({ action: 'TEMPLATE', text: title, location, details: description });

  if (event.timeUtc) {
    const start = new Date(event.timeUtc);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    parameters.set('dates', `${calendarDateTime(start)}/${calendarDateTime(end)}`);
    parameters.set('stz', 'Asia/Kolkata');
    parameters.set('etz', 'Asia/Kolkata');
  } else {
    const nextDay = new Date(event.date);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    const start = event.date.replaceAll('-', '');
    const end = calendarDateTime(nextDay).slice(0, 8);
    parameters.set('dates', `${start}/${end}`);
  }

  return `https://calendar.google.com/calendar/render?${parameters}`;
}
