const names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

export function localClock(now: Date, timeZone: string) {
  if (!timeZone) throw new Error("Missing time zone");
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit",
  }).formatToParts(now);
  const { year, month, day, hour, minute } = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return { date: [day, month, year].join("-"), minutes: Number(hour) * 60 + Number(minute) };
}

export function readSchedule(data: {
  meta: { timezone: string };
  date: { gregorian: { date: string } };
  timings: Record<string, string>;
}, now: Date) {
  const timeZone = data.meta.timezone;
  const { date } = localClock(now, timeZone);
  if (date !== data.date.gregorian.date) throw new Error("Wrong prayer date");
  const prayers = names.map(name => {
    const time = data.timings[name];
    if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
      throw new Error("Invalid timing");
    const [hour, minute] = time.split(":").map(Number);
    return { name, time, minutes: hour * 60 + minute };
  });
  return { prayers, date, timeZone };
}

export function displaySchedule(schedule: ReturnType<typeof readSchedule>, now: Date) {
  const clock = localClock(now, schedule.timeZone);
  if (clock.date !== schedule.date) return null;
  // Tomorrow's Fajr can differ from today's.
  const next = schedule.prayers.find(p => p.minutes > clock.minutes);
  const delta = next ? next.minutes - clock.minutes : 0;
  return {
    prayerTimes: schedule.prayers.map(p => ({ ...p, isNext: p === next })),
    nextPrayer: next?.name ?? null,
    timeToNext: next ? (delta >= 60 ? Math.floor(delta / 60) + "h " : "") + delta % 60 + "m" : null,
    timeZone: schedule.timeZone,
  };
}
