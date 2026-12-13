import { calendarResponse } from '../../calendar';
import { events } from '../../wedding';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return events.map(event => ({ file: `${event.id}.ics` }));
}

export async function GET(request, { params }) {
  const { file } = await params;
  const event = events.find(item => `${item.id}.ics` === file);
  return event ? calendarResponse([event]) : new Response(null, { status: 404 });
}
