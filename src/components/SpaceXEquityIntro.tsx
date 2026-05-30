import {
  SPACEX_SHARE_PRICE,
  SPACEX_TICKER,
  SPACEX_IPO_VALUATION_LOW,
  SPACEX_IPO_VALUATION_HIGH,
  SPACEX_TOTAL_SHARES_B,
  SPACEX_CLASS_A_SHARES,
  SPACEX_CLASS_B_SHARES,
  SPACEX_IPO_RAISE_TARGET,
  SPACEX_PRE_SPLIT_PRICE,
  SPACEX_SECONDARY_PRICE_LOW,
  SPACEX_SECONDARY_PRICE_HIGH,
  SPACEX_IPO_PRICE_LOW,
  SPACEX_IPO_PRICE_HIGH,
} from '../config/spacex'

function formatShares(n: number) {
  return n.toLocaleString('en-US')
}

export function SpaceXEquityIntro() {
  return (
    <section id="share-overview" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="section-label mb-3">Official S-1 Disclosure</p>
          <h2 className="text-3xl font-bold text-chrome-light md:text-4xl">
            SpaceX Equity &amp; Share Structure
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-xgray-400">
            Following SpaceX&apos;s formal S-1 filing with the U.S. Securities and
            Exchange Commission (SEC) in May 2026 — ahead of a planned mid-June
            NASDAQ listing under ticker{' '}
            <span className="font-semibold text-chrome-light">{SPACEX_TICKER}</span>{' '}
            — the company&apos;s true equity and pricing data has been disclosed to
            the public for the first time. To lower the barrier for retail
            investors, SpaceX completed a{' '}
            <span className="font-semibold text-chrome-light">1-for-5 stock split</span>{' '}
            concurrently with the filing.
          </p>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: `$${SPACEX_SHARE_PRICE}`, label: 'Post-Split Fair Value / Share' },
            { value: SPACEX_TICKER, label: 'NASDAQ Ticker' },
            {
              value: `$${SPACEX_IPO_VALUATION_LOW}T–$${SPACEX_IPO_VALUATION_HIGH}T`,
              label: 'Target IPO Valuation',
            },
            { value: `$${SPACEX_IPO_RAISE_TARGET}B`, label: 'Max IPO Proceeds' },
          ].map((stat) => (
            <div key={stat.label} className="metal-card p-6">
              <div className="relative">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="metal-card p-8">
            <div className="relative">
              <p className="section-label mb-3">1 · Total Share Count</p>
              <h3 className="mb-4 text-xl font-bold text-chrome-light">
                How Many Shares Does SpaceX Have?
              </h3>
              <p className="mb-6 leading-relaxed text-xgray-400">
                Per the prospectus, SpaceX&apos;s pre-IPO capital structure consists
                of two classes of common stock — a dual-class structure where Class B
                carries higher voting rights to preserve Elon Musk&apos;s control:
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-chrome-light">
                      Class A Common Stock
                    </span>
                    <span className="text-xs text-xgray-500">1 vote / share</span>
                  </div>
                  <p className="mt-2 text-2xl font-bold chrome-text">
                    {formatShares(SPACEX_CLASS_A_SHARES)}
                  </p>
                  <p className="text-xs text-xgray-500">~6.82 billion shares</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-chrome-light">
                      Class B Common Stock
                    </span>
                    <span className="text-xs text-xgray-500">10 votes / share</span>
                  </div>
                  <p className="mt-2 text-2xl font-bold chrome-text">
                    {formatShares(SPACEX_CLASS_B_SHARES)}
                  </p>
                  <p className="text-xs text-xgray-500">~5.70 billion shares</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                <p className="text-sm font-semibold text-blue-200">
                  Total Outstanding: ~{SPACEX_TOTAL_SHARES_B} Billion Shares
                </p>
                <p className="mt-2 text-xs leading-relaxed text-xgray-500">
                  Note: Final share count will increase at IPO as new shares are
                  issued to raise up to ${SPACEX_IPO_RAISE_TARGET} billion in the
                  largest public offering in history.
                </p>
              </div>
            </div>
          </div>

          <div className="metal-card p-8">
            <div className="relative">
              <p className="section-label mb-3">2 · Share Price</p>
              <h3 className="mb-4 text-xl font-bold text-chrome-light">
                What Does One Share Cost?
              </h3>
              <p className="mb-6 leading-relaxed text-xgray-400">
                SpaceX share pricing spans private-market fair value and the
                anticipated public offering range — both reshaped by the recent
                1-for-5 split:
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <p className="text-xs uppercase tracking-wider text-emerald-400/80">
                    Post-Split Private Fair Value
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-300">
                    ~${SPACEX_SHARE_PRICE} / share
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-xgray-500">
                    Pre-split fair value was ${SPACEX_PRE_SPLIT_PRICE}/share. After
                    the 1-for-5 split, the per-share fair value is approximately
                    ${SPACEX_SHARE_PRICE}. This is the reference price for this
                    pre-market subscription program.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs uppercase tracking-wider text-xgray-500">
                    Secondary Market (Forge Global)
                  </p>
                  <p className="mt-1 text-xl font-bold text-chrome-light">
                    ${SPACEX_SECONDARY_PRICE_LOW} – ${SPACEX_SECONDARY_PRICE_HIGH} / share
                  </p>
                  <p className="mt-2 text-xs text-xgray-500">
                    Recent private-market trades on platforms such as Forge Global.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs uppercase tracking-wider text-xgray-500">
                    Expected IPO Offer Price
                  </p>
                  <p className="mt-1 text-xl font-bold text-chrome-light">
                    ${SPACEX_IPO_PRICE_LOW} – ${SPACEX_IPO_PRICE_HIGH} / share
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-xgray-500">
                    Based on the ${SPACEX_IPO_VALUATION_LOW}T–${SPACEX_IPO_VALUATION_HIGH}T
                    valuation target and total share count, underwriters expect the
                    mid-June NASDAQ debut price to fall in this range.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 metal-card p-8">
          <div className="relative">
            <p className="section-label mb-3">Control Structure</p>
            <h3 className="mb-4 text-xl font-bold text-chrome-light">
              Voting Control Remains Consolidated
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  value: '~42%',
                  label: 'Musk Economic Stake',
                  desc: 'Approximate equity ownership held by Elon Musk pre-IPO.',
                },
                {
                  value: '93.6%',
                  label: 'Class B Ownership',
                  desc: 'Musk controls nearly all Class B shares (10 votes each).',
                },
                {
                  value: '85.1%',
                  label: 'Total Voting Power',
                  desc: 'Absolute voting control retained ahead of public listing.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-black/40 p-5"
                >
                  <p className="text-2xl font-bold chrome-text">{item.value}</p>
                  <p className="mt-1 text-sm font-semibold text-chrome-light">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-xgray-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-xgray-500">
              Publicly offered Class A shares carry 1 vote per share. Retail investors
              participate in SpaceX&apos;s growth upside but do not hold decision-making
              authority over corporate strategy — a structure consistent with other
              Musk-led dual-class listings.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-chrome-light">
                Pre-Market Subscription Price
              </p>
              <p className="mt-1 text-xs text-xgray-500">
                1 share ≈ {SPACEX_SHARE_PRICE} USDC · Min. pre-market subscription {Math.ceil(1000 / SPACEX_SHARE_PRICE)} shares (~1,000 USDC)
              </p>
            </div>
            <a href="#equity" className="btn-secondary shrink-0 text-center">
              View Allocation Tiers →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
