import test from "node:test";
import assert from "node:assert/strict";
import { readSchedule, displaySchedule } from "../src/hooks/prayerClock.ts";

const now = new Date("2026-03-01T21:58Z");
const data = {
  meta: { timezone: "Asia/Singapore" },
  date: { gregorian: { date: "02-03-2026" } },
  timings: { Fajr: "06:00", Dhuhr: "13:00", Asr: "16:30", Maghrib: "19:10", Isha: "20:30" },
};

test("uses the selected location's date and clock", () => {
  const schedule = readSchedule(data, now);
  assert.equal(displaySchedule(schedule, now).timeToNext, "2m");
  assert.equal(displaySchedule(schedule, new Date("2026-03-02T13:00Z")).nextPrayer, null);
  assert.equal(displaySchedule(schedule, new Date("2026-03-02T16:00Z")), null);
});

test("rejects stale dates, missing zones and invalid times", () => {
  assert.throws(() => readSchedule(data, new Date("2026-03-01T00:00Z")));
  assert.throws(() => readSchedule({ ...data, meta: {} }, now));
  assert.throws(() => readSchedule({ ...data, timings: { ...data.timings, Asr: "25:00" } }, now));
});

function newYork(date, now, Fajr) {
  const schedule = readSchedule({
    meta: { timezone: "America/New_York" },
    date: { gregorian: { date } },
    timings: { ...data.timings, Fajr },
  }, now);
  return displaySchedule(schedule, now);
}

test("counts elapsed minutes across spring-forward and fall-back", () => {
  const spring = new Date("2026-03-08T06:30:00Z");
  const autumn = new Date("2026-11-01T04:30:00Z");
  assert.equal(newYork("08-03-2026", spring, "05:30").timeToNext, "3h 0m");
  assert.equal(newYork("01-11-2026", autumn, "05:30").timeToNext, "6h 0m");
});

test("keeps the timetable but hides a countdown with missing or ambiguous local times", () => {
  const skipped = newYork("08-03-2026", new Date("2026-03-08T06:30:00Z"), "02:30");
  const repeated = newYork("01-11-2026", new Date("2026-11-01T04:30:00Z"), "01:30");
  for (const display of [skipped, repeated]) {
    assert.equal(display.timeToNext, null);
    assert.equal(display.prayerTimes.length, 5);
    assert.equal(display.prayerTimes.some(p => p.isNext), false);
  }
});
