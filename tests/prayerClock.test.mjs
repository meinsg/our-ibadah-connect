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
