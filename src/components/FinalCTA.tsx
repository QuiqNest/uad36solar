import { useEffect, useState } from 'react';
import { countdownFrom, countdownLabel } from '../lib/countdown';

const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" /><path d="m13 5 7 7-7 7" />
  </svg>
);

export default function FinalCTA({ monthsLeft, daysLeft }: { monthsLeft: number; daysLeft: number }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  // Build-time value renders the SSR markup; the browser recomputes on mount so
  // the copy stays correct however long ago the site was last built.
  const [countdown, setCountdown] = useState(() => countdownLabel(monthsLeft, daysLeft));
  useEffect(() => {
    const c = countdownFrom();
    setCountdown(countdownLabel(c.monthsLeft, c.daysLeft));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    try {
      const body = new URLSearchParams({
        'form-name': 'uad36-updates',
        email,
        'bot-field': '',
      });
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (res.ok) {
        setSent(true);
        setEmail('');
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  };

  return (
    <section id="updates" className="border-t hairline bg-[#050507]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-24 md:py-36">
        <div className="reveal">
          <div className="section-num mb-6">06 / THE NEXT MOVE</div>
          <h2 className="font-display text-white text-[44px] sm:text-[68px] md:text-[96px] leading-[0.95] max-w-[14ch]">
            {countdown} until the rules change.
          </h2>
          <p className="text-[#9A9AA0] text-lg md:text-xl mt-7 max-w-[58ch] leading-relaxed">
            Run the Power Flip on any address. Before the tour. Before the offer. Before November 2.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="https://quiqnest.com/solar-ready-homes" className="pill-btn primary">
              Run the Power Flip <ArrowRight size={16} />
            </a>
            <div className="text-[#5A5A60] font-mono text-[12px] tracking-widest">→ quiqnest.com/solar-ready-homes</div>
          </div>

          <div className="mt-16 border-t hairline pt-10 grid md:grid-cols-2 gap-10">
            <div>
              <div className="eyebrow text-[#F01111] mb-3">UAD 3.6 mandate updates</div>
              <p className="text-[#9A9AA0] text-[15px] max-w-[42ch] leading-relaxed">
                Short, factual notes on UAD 3.6 implementation. No marketing. Sent only when something material moves.
              </p>
            </div>
            <div>
              <form
                onSubmit={submit}
                className="flex flex-col sm:flex-row gap-3"
                name="uad36-updates"
                data-netlify="true"
                netlify-honeypot="bot-field"
              >
                <input type="hidden" name="form-name" value="uad36-updates" />
                <p className="hidden">
                  <label>Do not fill this out: <input name="bot-field" /></label>
                </p>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 bg-[#0A0A0C] border border-[#1A1A1C] focus:border-[#F01111] outline-none text-white px-5 py-4 text-[15px] rounded-md font-mono"
                  required
                />
                <button type="submit" className="pill-btn primary !rounded-md">
                  {sent ? 'Subscribed' : 'Get updates'} <ArrowRight size={16} />
                </button>
              </form>
              {error && (
                <p className="text-[#F01111] text-[13px] mt-2 font-mono">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
