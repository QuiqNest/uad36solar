import { useEffect, useState } from 'react';

const TARGET = new Date('2026-11-02T00:00:00-05:00').getTime();

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, TARGET - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return { days, hours, mins, secs };
}

function DigitBlock({ value, label }: { value: number; label: string }) {
  const v = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="digit-tile rounded-md px-3 sm:px-4 py-3 sm:py-4 text-2xl sm:text-4xl md:text-5xl text-white min-w-[64px] sm:min-w-[88px] text-center">
        {v}
      </div>
      <div className="eyebrow text-[#5A5A60] mt-2">{label}</div>
    </div>
  );
}

export default function Countdown() {
  const { days, hours, mins, secs } = useCountdown();
  return (
    <div className="flex items-end gap-2 sm:gap-3">
      <DigitBlock value={days} label="Days" />
      <div className="text-[#2A2A2E] text-3xl sm:text-5xl pb-6">:</div>
      <DigitBlock value={hours} label="Hours" />
      <div className="text-[#2A2A2E] text-3xl sm:text-5xl pb-6">:</div>
      <DigitBlock value={mins} label="Min" />
      <div className="text-[#2A2A2E] text-3xl sm:text-5xl pb-6">:</div>
      <DigitBlock value={secs} label="Sec" />
    </div>
  );
}
