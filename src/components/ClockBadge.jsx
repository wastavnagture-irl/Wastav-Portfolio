import { useEffect, useState } from 'react';

function formatNagpurTime() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  return `NAGPUR · ${timeStr} IST`;
}

export default function ClockBadge() {
  const [currentTime, setCurrentTime] = useState(formatNagpurTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(formatNagpurTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <span className="os-time-badge">{currentTime}</span>;
}
