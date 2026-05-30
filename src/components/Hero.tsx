export function Hero() {
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-3xl" />
        <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-white/[0.02] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-medium text-xgray-400">
            Pre-Market Equity Access · Powered by Bybit
          </span>
        </div>

        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="chrome-text">SpaceX</span>
          <br />
          <span className="text-chrome-light">Pre-Market Subscription</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-xgray-400 md:text-xl">
          SpaceX filed its S-1 with the SEC in May 2026 and targets a mid-June
          NASDAQ debut (SPCX). Complete pre-market subscription at{' '}
          <span className="font-semibold text-chrome-light">$105.32/share</span>{' '}
          (post 1-for-5 split) with USDC on Ethereum — minimum 1,000 USDC.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#subscribe" className="btn-primary">
            Pre-Market Subscribe
          </a>
          <a href="#share-overview" className="btn-secondary">
            View Share Structure
          </a>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: '$1.75T–$2T', label: 'Target IPO Valuation' },
            { value: '$105.32', label: 'Post-Split Share Price' },
            { value: '125.2B', label: 'Total Shares Outstanding' },
            { value: 'SPCX', label: 'NASDAQ Ticker' },
          ].map((stat) => (
            <div key={stat.label} className="metal-card p-6">
              <div className="relative">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="metal-card p-8">
            <div className="relative">
              <p className="section-label mb-3">Company Overview</p>
              <h2 className="mb-4 text-2xl font-bold text-chrome-light">
                Redefining Space Exploration
              </h2>
              <p className="leading-relaxed text-xgray-400">
                Founded in 2002 by Elon Musk, Space Exploration Technologies Corp.
                (SpaceX) designs, manufactures, and launches advanced rockets and
                spacecraft. The company&apos;s mission is to reduce space transportation
                costs and enable the colonization of Mars.
              </p>
              <p className="mt-4 leading-relaxed text-xgray-400">
                SpaceX has revolutionized the aerospace industry with reusable
                rocket technology, the Falcon 9 and Starship programs, and the
                Starlink satellite constellation providing global broadband
                internet coverage.
              </p>
            </div>
          </div>

          <div className="metal-card p-8">
            <div className="relative">
              <p className="section-label mb-3">Core Business Lines</p>
              <h2 className="mb-4 text-2xl font-bold text-chrome-light">
                Multi-Domain Space Economy
              </h2>
              <ul className="space-y-4">
                {[
                  {
                    title: 'Launch Services',
                    desc: 'Falcon 9 & Falcon Heavy — the world\'s most flown orbital-class rockets with industry-leading reliability.',
                  },
                  {
                    title: 'Starship Program',
                    desc: 'Next-generation fully reusable super heavy-lift launch system designed for Mars missions and point-to-point Earth travel.',
                  },
                  {
                    title: 'Starlink',
                    desc: 'Low Earth orbit satellite constellation delivering high-speed, low-latency broadband to underserved regions worldwide.',
                  },
                  {
                    title: 'Dragon & Crew',
                    desc: 'Human-rated spacecraft for NASA Commercial Crew Program and private orbital missions.',
                  },
                ].map((item) => (
                  <li key={item.title} className="border-l-2 border-white/10 pl-4">
                    <p className="font-semibold text-chrome-light">{item.title}</p>
                    <p className="mt-0.5 text-sm text-xgray-500">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
