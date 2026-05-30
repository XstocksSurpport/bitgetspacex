const EQUITY_TIERS = [
  {
    tier: 'Tier I — Pioneer',
    range: '1,000 – 9,999 USDC',
    allocation: '0.001% – 0.009%',
    benefits: [
      'Pre-market equity token allocation',
      'Quarterly valuation reports',
      'Digital pre-market subscription certificate (NFT)',
    ],
  },
  {
    tier: 'Tier II — Orbital',
    range: '10,000 – 49,999 USDC',
    allocation: '0.01% – 0.049%',
    benefits: [
      'All Tier I benefits',
      'Priority access to secondary market listing',
      'Exclusive SpaceX mission livestream access',
      'Annual investor briefing (virtual)',
    ],
    featured: true,
  },
  {
    tier: 'Tier III — Stellar',
    range: '50,000 – 249,999 USDC',
    allocation: '0.05% – 0.24%',
    benefits: [
      'All Tier II benefits',
      'Enhanced liquidity window at IPO',
      'Dedicated account manager',
      'Quarterly governance voting rights',
    ],
  },
  {
    tier: 'Tier IV — Galactic',
    range: '250,000+ USDC',
    allocation: '0.25%+',
    benefits: [
      'All Tier III benefits',
      'Institutional-grade custody integration',
      'Direct Bybit OTC desk access',
      'Custom vesting schedule negotiation',
      'VIP invitation to SpaceX launch events',
    ],
  },
]

const ALLOCATION_BREAKDOWN = [
  { label: 'Public Pre-Market Pool', pct: 35, color: 'bg-blue-400' },
  { label: 'Institutional Reserve', pct: 25, color: 'bg-purple-400' },
  { label: 'Employee & Insider Lock-up', pct: 20, color: 'bg-emerald-400' },
  { label: 'Strategic Partners (Bybit Ecosystem)', pct: 12, color: 'bg-amber-400' },
  { label: 'Community & Staking Rewards', pct: 8, color: 'bg-rose-400' },
]

export function EquityAllocation() {
  return (
    <section id="equity" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="section-label mb-3">Equity Structure</p>
          <h2 className="text-3xl font-bold text-chrome-light md:text-4xl">
            SpaceX Pre-Market Allocation
          </h2>
          <p className="mt-4 max-w-2xl text-xgray-400">
            Equity is tokenized and distributed across tiered pre-market subscription levels.
            Allocations represent proportional pre-market ownership rights, with
            vesting schedules aligned to SpaceX&apos;s anticipated public offering timeline.
          </p>
        </div>

        <div className="mb-16 metal-card p-8">
          <div className="relative">
            <h3 className="mb-6 text-lg font-bold text-chrome-light">
              Total Pool Distribution
            </h3>
            <div className="mb-6 flex h-4 overflow-hidden rounded-full">
              {ALLOCATION_BREAKDOWN.map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} opacity-80`}
                  style={{ width: `${item.pct}%` }}
                  title={`${item.label}: ${item.pct}%`}
                />
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ALLOCATION_BREAKDOWN.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${item.color}`} />
                  <div>
                    <p className="text-sm font-medium text-chrome-light">{item.label}</p>
                    <p className="text-xs text-xgray-500">{item.pct}% of total pool</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {EQUITY_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`metal-card p-8 ${tier.featured ? 'ring-1 ring-white/20' : ''}`}
            >
              <div className="relative">
                {tier.featured && (
                  <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-chrome-light">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-chrome-light">{tier.tier}</h3>
                <p className="mt-1 text-sm text-xgray-500">{tier.range}</p>
                <p className="mt-4 text-2xl font-bold chrome-text">{tier.allocation}</p>
                <p className="text-xs text-xgray-500">Estimated equity share</p>
                <ul className="mt-6 space-y-2">
                  {tier.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-xgray-400">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 metal-card p-8">
          <div className="relative grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Vesting Period',
                value: '12-Month Cliff',
                desc: 'Followed by 24-month linear vesting post-IPO confirmation',
              },
              {
                title: 'Expected IPO Window',
                value: '2027 – 2028',
                desc: 'Subject to market conditions and regulatory approvals',
              },
              {
                title: 'Token Standard',
                value: 'ERC-1400',
                desc: 'Security token compliant with institutional custody standards',
              },
            ].map((item) => (
              <div key={item.title}>
                <p className="stat-label">{item.title}</p>
                <p className="stat-value mt-2">{item.value}</p>
                <p className="mt-2 text-sm text-xgray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
