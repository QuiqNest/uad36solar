import { useEffect, useState } from 'react';
import { countdownFrom, countdownLabel } from '../lib/countdown';

const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" /><path d="m13 5 7 7-7 7" />
  </svg>
);

const AUDIENCES = [
  {
    key: 'buyers',
    label: 'Homebuyers',
    headline: 'Leased solar never added value to a home. UAD 3.6 makes the zero official.',
    body: [
      'Most appraisers quietly assigned leased systems zero value for years. Now it is structured, machine-enforced, and impossible to argue.',
      'The only solar worth caring about going forward is owned solar. FHA Clear-Title Solar is owned from day one, financed inside your FHA mortgage at purchase.',
      'Same cash to close. Lower monthly payment. Higher home value. No appraisal gap.',
    ],
    cta: 'Run the Power Flip on your next home',
    href: 'https://quiqnest.com/solar-ready-homes',
    bullets: ['Same cash to close', 'Lower monthly payment', 'Higher home value', 'No appraisal gap'],
  },
  {
    key: 'realtors',
    label: 'Realtors',
    headline: 'On November 2, every listing gets sorted by solar type.',
    body: [
      'Listings with leased or UCC-1 financed solar will become harder to comp. Days on market goes up. Listings with owned solar become easier to defend at higher prices.',
      'Realtors who understand this now will win listings in November. Realtors who learn it on November 3 will be cleaning up after lost commissions.',
      'Pre-position your inventory now. Sellers with the wrong solar need a plan before the field hardens.',
    ],
    cta: 'Pre-position your listings',
    href: 'https://quiqnest.com/solar-ready-homes',
    bullets: ['Win listings today', 'Defend comps in November', 'Avoid lost commissions', 'Read the field, not the brochure'],
  },
  {
    key: 'lenders',
    label: 'Lenders',
    headline: 'Your AUS will flag UCC-1 solar automatically.',
    body: [
      'Loan files with leased or UCC-1 solar will trigger additional documentation, manual review escalation, and risk pricing adjustments.',
      'FHA Clear-Title Solar clears automated underwriting cleanly. No UCC-1. No lease. Owned from day one.',
      'Build the workflow now. Win clean pipelines in November.',
    ],
    cta: 'Get lender updates',
    href: '#updates',
    bullets: ['Clears AUS cleanly', 'No UCC-1 escalation', 'No lease side letter', 'Owned at funding'],
  },
];

export default function Audiences({ monthsLeft, daysLeft }: { monthsLeft: number; daysLeft: number }) {
  const [active, setActive] = useState('buyers');
  // Build-time value renders the SSR markup; the browser recomputes on mount so
  // the copy stays correct however long ago the site was last built.
  const [countdown, setCountdown] = useState(() => countdownLabel(monthsLeft, daysLeft));
  useEffect(() => {
    const c = countdownFrom();
    setCountdown(countdownLabel(c.monthsLeft, c.daysLeft));
  }, []);
  const a = AUDIENCES.find(x => x.key === active)!;

  return (
    <section id="audiences" className="border-t hairline bg-gradient-to-b from-[#050507] to-[#08080A]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="reveal flex items-start justify-between flex-wrap gap-6 mb-12">
          <div>
            <div className="section-num mb-4">03 / WHO WINS</div>
            <h2 className="font-display text-white text-[36px] md:text-[56px] max-w-[20ch]">
              Three audiences. One mandate. {countdown} left.
            </h2>
          </div>
          <p className="text-[#9A9AA0] max-w-[40ch] text-[15px] leading-relaxed">
            The structured field hits everyone. The playbook is different for each.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-10" role="tablist" aria-label="Audience tabs">
          {AUDIENCES.map(x => (
            <button
              key={x.key}
              role="tab"
              aria-selected={active === x.key}
              aria-controls={`panel-${x.key}`}
              id={`tab-${x.key}`}
              onClick={() => setActive(x.key)}
              className={`px-5 py-2.5 rounded-full text-[13.5px] font-semibold transition-all ${active === x.key ? 'tab-active' : 'tab-idle'}`}
            >
              For {x.label}
            </button>
          ))}
        </div>

        <div
          id={`panel-${a.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${a.key}`}
          key={a.key}
          className="grid md:grid-cols-12 gap-10 card p-8 md:p-12"
        >
          <div className="md:col-span-7">
            <div className="eyebrow text-[#F01111] mb-4">For {a.label}</div>
            <h3 className="font-display text-white text-[28px] md:text-[40px] leading-[1.05] max-w-[22ch]">
              {a.headline}
            </h3>
            <div className="mt-7 space-y-5 text-[#E8E8EA] text-[16px] leading-[1.75] max-w-[58ch]">
              {a.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-9">
              <a href={a.href} className="pill-btn primary">
                {a.cta} <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="border-l hairline pl-8 h-full">
              <div className="eyebrow text-[#5A5A60] mb-5">What you get</div>
              <ul className="space-y-4">
                {a.bullets.map((b, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#E8E8EA] text-[15px]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F01111]" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-10 p-5 border hairline">
                <div className="eyebrow text-[#5A5A60] mb-2">FHA Clear-Title Solar</div>
                <div className="text-[#E8E8EA] text-[14.5px] leading-relaxed">
                  Owned from day one. Financed inside the FHA mortgage at purchase. Installed after closing. No lease. No UCC-1.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
