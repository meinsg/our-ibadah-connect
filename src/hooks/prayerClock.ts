const names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

export function localClock(now: Date, timeZone: string) {
  if (!timeZone) throw new Error("Missing time zone");
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit",
  }).formatToParts(now);
  const { year, month, day, hour, minute } = Object.fromEntries(parts.map(p => [p.type, p.value]));
  // A wall-clock label only, not the UTC instant at this location.
  const midnight = Date.UTC(Number(year), Number(month) - 1, Number(day));
  const wallTime = midnight + (Number(hour) * 60 + Number(minute)) * 60000;
  return { date: [day, month, year].join("-"), midnight, wallTime };
}

export function readSchedule(data: {
  meta: { timezone: string };
  date: { gregorian: { date: string } };
  timings: Record<string, string>;
}, now: Date) {
  const timeZone = data.meta.timezone;
  const { date, midnight } = localClock(now, timeZone);
  if (date !== data.date.gregorian.date) throw new Error("Wrong prayer date");
  // Sample both sides of the local day so a daylight-saving change between
  // now and the next prayer does not add or remove an hour from the countdown.
  const offsets = new Set([-1, 0, 1].map(days => {
    const sample = midnight + days * 86400000;
    return localClock(new Date(sample), timeZone).wallTime - sample;
  }));
  const prayers = names.map(name => {
    const time = data.timings[name];
    if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
      throw new Error("Invalid timing");
    const [hour, minute] = time.split(":").map(Number);
    const wallTime = midnight + (hour * 60 + minute) * 60000;
    const instants = Array.from(offsets, offset => wallTime - offset)
      .filter(instant => localClock(new Date(instant), timeZone).wallTime === wallTime);
    // The provider supplies HH:mm only. Do not guess a skipped or repeated time.
    return { name, time, instant: instants.length === 1 ? instants[0] : null };
  });
  return { prayers, date, timeZone };
}

export function displaySchedule(schedule: ReturnType<typeof readSchedule>, now: Date) {
  const clock = localClock(now, schedule.timeZone);
  if (clock.date !== schedule.date) return null;
  // Tomorrow's Fajr can differ from today's.
  const next = schedule.prayers.every(p => p.instant !== null)
    ? schedule.prayers.find(p => p.instant! > now.getTime())
    : undefined;
  const delta = next ? Math.ceil((next.instant! - now.getTime()) / 60000) : 0;
  return {
    prayerTimes: schedule.prayers.map(p => ({ ...p, isNext: p === next })),
    nextPrayer: next?.name ?? null,
    timeToNext: next ? (delta >= 60 ? Math.floor(delta / 60) + "h " : "") + delta % 60 + "m" : null,
    timeZone: schedule.timeZone,
  };
}
