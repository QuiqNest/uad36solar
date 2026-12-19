import { useState } from 'react';

const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" /><path d="m13 5 7 7-7 7" />
  </svg>
);

const AUDIENCES = [
  {
    key: 'buyers',
    label: 'Homebuyers',
    headline: 'Ask who owns the solar before you make an offer.',
    body: [
      'The appraisal now records whether each solar system is owned, leased or under a power purchase agreement, and whether it carries a financing arrangement. That answer shapes whether the panels can count toward the appraised value.',
      'Under Fannie Mae policy, leased and PPA panels cannot be included in the appraised value, and panels that secure a separate loan cannot either, unless the documents show they cannot be repossessed. Ask for the purchase receipt, payoff letter, lease or loan documents early, before the appraisal is ordered.',
    ],
    cta: 'Check a home before the tour',
    href: 'https://quiqnest.com/solar-ready-homes',
    bullets: ['Ask who owns the panels', 'Get the lease or loan documents', 'Look for solar filings on title', 'Compare total monthly cost, not just price'],
  },
  {
    key: 'realtors',
    label: 'Realtors',
    headline: 'Put solar ownership in the listing file.',
    body: [
      'Appraisers now report the ownership and financing of every renewable energy component. A listing that documents it up front leaves the appraiser and the lender fewer open questions.',
      'At listing time, collect the purchase receipt or payoff letter, any lease or PPA, and any UCC filing. When the solar is leased or separately financed, tell buyers early how it will be treated, so the appraisal does not surprise anyone.',
    ],
    cta: 'See Solar-Ready Homes™',
    href: 'https://quiqnest.com/solar-ready-homes',
    bullets: ['Document ownership at listing', 'Disclose leases and solar loans early', 'Price with the appraisal in mind', 'Fewer surprises at underwriting'],
  },
  {
    key: 'appraisers',
    label: 'Appraisers',
    headline: 'Report the structure. Support the value with the market.',
    body: [
      'The Energy Efficient and Green Features section asks for each component, its ownership and its financing arrangement, any building certifications or efficiency ratings, and your conclusion on the impact to value or marketability.',
      'Under Fannie Mae policy, any contribution must reflect market reaction, compared in the sales grid, and not a dollar-for-dollar figure from installed cost or projected savings alone. Leased and PPA panels are personal property and stay out of the appraised value.',
    ],
    cta: 'Freddie Mac UAD resources',
    href: 'https://sf.freddiemac.com/tools-learning/uniform-mortgage-data-program/uad',
    bullets: ['Component, ownership, financing', 'Certifications and efficiency ratings', 'Market-supported adjustments', 'Leased and PPA stay out of value'],
  },
  {
    key: 'lenders',
    label: 'Lenders',
    headline: 'Settle solar ownership before the appraisal is ordered.',
    body: [
      'Fannie Mae makes the lender responsible for determining who owns the panels and how they are financed, and for giving the appraiser accurate information. Review the credit report, the title report and any UCC filings, and include solar debt or lease payments in the ratios as the Guide requires.',
      'If you are a seller operating under the one-time policy exception, UAD 2.6 reports lose collateral representation and warranty relief for value from March 1, 2027, and every new submission must use UAD 3.6 from May 20, 2027.',
    ],
    cta: 'Get UAD 3.6 updates',
    href: '#updates',
    bullets: ['Confirm ownership early', 'Check title and UCC filings', 'Give the appraiser accurate facts', 'Finish the UAD 3.6 transition'],
  },
  {
    key: 'builders',
    label: 'Builders',
    headline: 'Choose the solar structure at contract, not after.',
    body: [
      'Solar included in the purchase price and owned by the buyer follows standard appraisal requirements. Solar that is leased, or financed on its own with a repossession right, will not count toward value under Fannie Mae policy.',
      'Document each system, who owns it and any certifications or efficiency ratings for the home, so the appraiser has the facts the new report asks for.',
    ],
    cta: 'See Solar-Ready Homes™',
    href: 'https://quiqnest.com/solar-ready-homes',
    bullets: ['Decide ownership at contract', 'Document every energy feature', 'Keep certifications on file', 'Avoid leased systems on new homes'],
  },
];

export default function Audiences() {
  const [active, setActive] = useState('buyers');
  const a = AUDIENCES.find(x => x.key === active)!;

  return (
    <section id="audiences" className="border-t hairline bg-gradient-to-b from-[#050507] to-[#08080A]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="reveal flex items-start justify-between flex-wrap gap-6 mb-12">
          <div>
            <div className="section-num mb-4">03 / WHAT TO DO NOW</div>
            <h2 className="font-display text-white text-[36px] md:text-[56px] max-w-[20ch]">
              What each side of the transaction should do now.
            </h2>
          </div>
          <p className="text-[#9A9AA0] max-w-[40ch] text-[15px] leading-relaxed">
            The same structured fields reach everyone in the file. What to do about them depends on your seat at the table.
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
              <div className="eyebrow text-[#5A5A60] mb-5">Checklist</div>
              <ul className="space-y-4">
                {a.bullets.map((b, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#E8E8EA] text-[15px]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F01111]" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-10 p-5 border hairline">
                <div className="eyebrow text-[#5A5A60] mb-2">Clear-Title Solar™</div>
                <div className="text-[#E8E8EA] text-[14.5px] leading-relaxed">
                  Owned solar financed inside the home's purchase mortgage and installed after closing. No lease and no separate solar loan. Subject to program rules, borrower and property eligibility, and lender approval.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
