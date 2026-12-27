import { useState, useEffect } from "react";
import { displaySchedule, readSchedule } from "./prayerClock";

export const usePrayerTimes = (latitude?: number, longitude?: number) => {
  const [revision, refresh] = useState(0);
  const refetch = () => refresh(value => value + 1);
  const key = [latitude, longitude, revision].join("/");
  const [result, setResult] = useState<{
    key: string;
    display: ReturnType<typeof displaySchedule>;
  }>();
  const available = Number.isFinite(latitude) && Number.isFinite(longitude);

  useEffect(() => {
    if (!available) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let active = true;
    let interval: ReturnType<typeof setInterval> | undefined;

    async function load() {
      try {
        const timestamp = Math.floor(Date.now() / 1000);
        const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${latitude}&longitude=${longitude}&method=3`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Prayer service unavailable");
        // The old date-only cache lacks the location time zone needed for validation.
        const schedule = readSchedule((await response.json()).data, new Date());
        if (!active) return;
        const update = () => {
          const display = displaySchedule(schedule, new Date());
          if (display) setResult({ key, display });
          else refresh(value => value + 1);
        };
        update();
        interval = setInterval(update, 15000);
      } catch {
        if (active) setResult({ key, display: null });
      } finally {
        clearTimeout(timeout);
      }
    }
    void load();
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [available, key, latitude, longitude]);

  const display = result?.key === key ? result.display : null;
  return {
    prayerTimes: display?.prayerTimes ?? [],
    nextPrayer: display?.nextPrayer,
    timeToNext: display?.timeToNext,
    timeZone: display?.timeZone,
    loading: available && result?.key !== key,
    failed: available && result?.key === key && !display,
    refetch,
  };
};
