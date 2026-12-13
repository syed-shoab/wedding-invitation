import { calendarResponse } from '../calendar';
import { events } from '../wedding';

export const dynamic = 'force-static';

export function GET() {
  return calendarResponse(events);
}
