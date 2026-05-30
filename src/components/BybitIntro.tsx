const FEATURES = [
  {
    title: 'Global Derivatives & Spot Hub',
    desc: 'Bybit serves 20M+ users across 160+ countries, ranking among the top crypto exchanges worldwide by trading volume with deep liquidity across spot and derivatives markets.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: 'Institutional RWA Access',
    desc: 'Bybit\'s institutional services and Real World Asset initiatives bridge traditional finance and on-chain markets, enabling compliant pre-IPO equity tokenization with USDC settlement.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    ),
  },
  {
    title: 'Bybit Web3 Wallet',
    desc: 'Connect via Bybit Web3 Wallet or any EVM-compatible wallet. Seamless onboarding with multi-chain support and secure self-custody for on-chain pre-market subscriptions.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
      />
    ),
  },
  {
    title: 'Security & Transparency',
    desc: 'Industry-leading security architecture with multi-signature cold storage, regular proof-of-reserves audits, and comprehensive KYC/AML compliance across regulated markets.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    ),
  },
]

const STATS = [
  { value: '$30B+', label: 'Daily Trading Volume' },
  { value: '20M+', label: 'Registered Users' },
  { value: '160+', label: 'Countries & Regions' },
  { value: '2018', label: 'Founded' },
]

export function BybitIntro() {
  return (
    <section id="bybit" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="section-label mb-3">Exchange Partner</p>
          <h2 className="text-3xl font-bold text-chrome-light md:text-4xl">
            Powered by Bybit
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xgray-400">
            Bybit is a leading global cryptocurrency exchange founded in 2018,
            renowned for derivatives and spot trading excellence. This pre-market
            SpaceX pre-market subscription is facilitated through Bybit&apos;s institutional
            trading desk and on-chain RWA infrastructure.
          </p>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="metal-card p-6 text-center">
              <div className="relative">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="metal-card p-8">
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <svg
                    className="h-6 w-6 text-chrome-light"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-chrome-light">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-xgray-400">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 metal-card p-8">
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/20 to-orange-600/5">
              <span className="text-2xl font-black text-orange-300">B</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-chrome-light">
                Why Bybit for Pre-Market Equity?
              </h3>
              <p className="mt-2 leading-relaxed text-xgray-400">
                Bybit combines world-class trading infrastructure with cutting-edge
                Web3 capabilities. Through its institutional desk and strategic
                partnerships with licensed custodians, Bybit enables qualified
                investors to access pre-IPO opportunities previously limited to
                private markets — now settled instantly with USDC on Ethereum
                Mainnet.
              </p>
            </div>
            <a
              href="https://www.bybit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0"
            >
              Visit Bybit →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
