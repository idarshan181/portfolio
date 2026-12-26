/** The start of every opening in my Cal.com calendar, by day, for the next days. Throws when Cal.com does not answer. */
export async function openSlots(days: number): Promise<string[][]> {
  const start = new Date();
  const end = new Date(start.getTime() + days * 86_400_000);
  const query = new URLSearchParams({ eventTypeSlug: '30min', username: 'idarshan18', start: start.toISOString(), end: end.toISOString() });
  const response = await fetch(`https://api.cal.com/v2/slots?${query}`, { headers: { 'cal-api-version': '2024-09-04' }, signal: AbortSignal.timeout(12_000) });
  if (!response.ok) {
    throw new Error(`Cal.com answered ${response.status}`);
  }
  const { data } = await response.json() as { data: Record<string, { start: string }[]> };
  return Object.values(data).filter(day => day.length).map(day => day.map(slot => slot.start));
}
