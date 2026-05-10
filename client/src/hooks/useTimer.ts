import { useEffect, useState } from "react";

export function useTimer(totalSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  useEffect(() => {
    setSecondsLeft(totalSeconds);
  }, [totalSeconds]);

  useEffect(() => {
    if (totalSeconds <= 0) {
      setSecondsLeft(0);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 0 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [totalSeconds]);

  return { secondsLeft, setSecondsLeft };
}
