"use client";

import { useEffect, useState } from "react";

export default function LocalClock() {
  const [time, setTime] = useState("--:--:-- WAT");

  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Date().toLocaleTimeString("en-GB", {
            timeZone: "Africa/Lagos",
            hour12: false,
          }) + " WAT",
        );
      } catch {
        // ignore — keep last known time if the environment lacks tz data
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <>{time}</>;
}
