import { bride, groom } from './wedding';
import { calendarDateTime, eventCalendarDetails } from './calendar-event';

function escapeText(text) {
  return text.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll(',', '\\,').replaceAll(';', '\\;');
}

function foldLine(line) {
  const parts = [];
  let part = '';
  for (const character of line) {
    if (Buffer.byteLength(part + character) > 75) {
      parts.push(part);
      part = ' ';
    }
    part += character;
  }
  return [...parts, part].join('\r\n');
}

export function calendarResponse(events) {
  const stamp = calendarDateTime(new Date());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${groom.firstName} and ${bride.firstName}//Wedding Celebrations//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events.flatMap(event => {
      const { title, location, description } = eventCalendarDetails(event);
      return [
        'BEGIN:VEVENT',
        `UID:${event.id}-${event.date}@aqsamahreen510syed-ui.github.io`,
        `DTSTAMP:${stamp}`,
        event.timeUtc ? `DTSTART:${calendarDateTime(new Date(event.timeUtc))}` : `DTSTART;VALUE=DATE:${event.date.replaceAll('-', '')}`,
        `SUMMARY:${escapeText(title)}`,
        `LOCATION:${escapeText(location)}`,
        `DESCRIPTION:${escapeText(description)}`,
        `URL:${event.map}`,
        'END:VEVENT',
      ];
    }),
    'END:VCALENDAR',
  ];

  return new Response(`${lines.map(foldLine).join('\r\n')}\r\n`, {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
}
