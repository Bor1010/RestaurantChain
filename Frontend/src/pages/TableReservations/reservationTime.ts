const restaurantDateTimeFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jerusalem',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

export function getRestaurantDateTime(now: Date): { date: string; time: string } {
  const parts = restaurantDateTimeFormatter.formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value;
  return {
    date: `${part('year')}-${part('month')}-${part('day')}`,
    time: `${part('hour')}:${part('minute')}:${part('second')}`,
  };
}

export function isFutureReservation(date: string, time: string, now: Date): boolean {
  const current = getRestaurantDateTime(now);
  return date > current.date || (date === current.date && `${time}:00` > current.time);
}
