import { Card } from "@/components/ui/card";
import { Clock, MapPin, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { usePrayerTimes } from "@/hooks/usePrayerTimes";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSharedLocation } from "@/contexts/LocationContext";

const PrayerTimes = () => {
  const { t } = useLanguage();
  const [currentTime, setCurrentTime] = useState(new Date());
  const { location, loading: locationLoading, refetch: refetchLocation } = useSharedLocation();
  const { prayerTimes, timeZone, failed, loading: prayerLoading, nextPrayer, timeToNext, refetch: refetchPrayer } = usePrayerTimes(
    location?.latitude,
    location?.longitude
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    refetchLocation();
    refetchPrayer();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: true,
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const locationText = locationLoading
    ? t("prayer.gettingLocation")
    : location
      ? `${location.city || "Unknown City"}, ${location.country || "Unknown Country"}`
      : t("prayer.locationUnavailable");

  return (
    <Card className="p-4 sm:p-6 shadow-prayer bg-spiritual border-accent">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          <h2 className="text-base sm:text-lg font-semibold text-foreground font-inter">{t("prayer.title")}</h2>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="text-xs sm:text-sm text-muted-foreground">{formatTime(currentTime)}</div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            aria-label="Refresh prayer times"
            disabled={locationLoading || prayerLoading}
            className="h-6 w-6 sm:h-8 sm:w-8 p-0 touch-manipulation"
          >
            <RefreshCw className={`h-3 w-3 sm:h-4 sm:w-4 ${(locationLoading || prayerLoading) ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3 sm:mb-4 text-xs sm:text-sm text-muted-foreground">
        <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
        <span className="truncate">{locationText}</span>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {failed && <p role="status">Prayer times unavailable. Please refresh to retry.</p>}
        {prayerTimes.map((prayer) => (
          <div
            key={prayer.name}
            className={`flex items-center justify-between p-2 sm:p-3 rounded-lg transition-all touch-manipulation ${
              prayer.isNext ? "bg-gradient-spiritual text-primary-foreground shadow-soft" : "bg-accent/50 text-foreground"
            }`}
          >
            <span className={`font-medium font-inter text-sm sm:text-base ${prayer.isNext ? "font-semibold" : ""}`}>
              {prayer.name}
            </span>
            <span className={`font-inter text-sm sm:text-base ${prayer.isNext ? "font-bold lg:text-lg" : "text-muted-foreground"}`}>
              {prayer.time}
            </span>
          </div>
        ))}
      </div>

      {nextPrayer && timeToNext && (
        <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-gold/10 border border-gold/20 rounded-lg">
          <p className="text-center text-xs sm:text-sm text-gold-foreground font-inter">
            {t("prayer.next")} <span className="font-semibold">{nextPrayer}</span> {t("prayer.in")} {timeToNext}
          </p>
        </div>
      )}
    </Card>
  );
};

export default PrayerTimes;
