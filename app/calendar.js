import { couple } from './wedding';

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
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aqsa and Faizan//Wedding Celebrations//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events.flatMap(event => [
      'BEGIN:VEVENT',
      `UID:${event.id}-${event.date}@aqsamahreen510syed-ui.github.io`,
      `DTSTAMP:${stamp}`,
      event.timeUtc ? `DTSTART:${event.timeUtc}` : `DTSTART;VALUE=DATE:${event.date.replaceAll('-', '')}`,
      `SUMMARY:${escapeText(`${event.title} | ${couple}`)}`,
      `LOCATION:${escapeText(`${event.venue}, ${event.city}`)}`,
      `DESCRIPTION:${escapeText([event.time, event.note, `Directions: ${event.map}`].filter(Boolean).join('\n'))}`,
      `URL:${event.map}`,
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
  ];

  return new Response(`${lines.map(foldLine).join('\r\n')}\r\n`, {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
}
