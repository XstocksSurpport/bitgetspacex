export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="section-label mb-3">Get in Touch</p>
          <h2 className="text-3xl font-bold text-chrome-light md:text-4xl">
            Contact & Resources
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="metal-card p-8">
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                    <path
                      d="M4 18L12 4L20 18H15L12 12L9 18H4Z"
                      stroke="url(#spacexGrad)"
                      strokeWidth="1.5"
                      fill="url(#spacexGrad)"
                    />
                    <defs>
                      <linearGradient id="spacexGrad" x1="4" y1="4" x2="20" y2="18">
                        <stop stopColor="#e7e9ea" />
                        <stop offset="1" stopColor="#71767b" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-chrome-light">SpaceX</h3>
                  <p className="text-sm text-xgray-500">Space Exploration Technologies</p>
                </div>
              </div>

              <ul className="space-y-4">
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">Website</p>
                  <a
                    href="https://www.spacex.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    www.spacex.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">Headquarters</p>
                  <p className="text-sm text-xgray-400">
                    1 Rocket Road, Hawthorne, CA 90250, United States
                  </p>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">
                    Investor Relations
                  </p>
                  <a
                    href="mailto:investors@spacex.com"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    investors@spacex.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">Media</p>
                  <a
                    href="mailto:media@spacex.com"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    media@spacex.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="metal-card p-8">
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-orange-500/20 to-orange-600/10">
                  <span className="text-xl font-black text-orange-300">B</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-chrome-light">Bybit</h3>
                  <p className="text-sm text-xgray-500">Global Crypto Exchange & Web3 Platform</p>
                </div>
              </div>

              <ul className="space-y-4">
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">Website</p>
                  <a
                    href="https://www.bybit.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    www.bybit.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">Headquarters</p>
                  <p className="text-sm text-xgray-400">
                    Dubai, United Arab Emirates
                  </p>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">Support</p>
                  <a
                    href="mailto:support@bybit.com"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    support@bybit.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">
                    Institutional Desk
                  </p>
                  <a
                    href="mailto:vip@bybit.com"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    vip@bybit.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-xgray-600">
                    RWA Program
                  </p>
                  <a
                    href="mailto:rwa@bybit.com"
                    className="text-sm text-chrome-light transition hover:underline"
                  >
                    rwa@bybit.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 metal-card p-6">
          <div className="relative flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-xgray-500">
              For pre-market subscription inquiries, contact{' '}
              <a
                href="mailto:spacex-subscribe@bybit.com"
                className="text-chrome-light hover:underline"
              >
                spacex-subscribe@bybit.com
              </a>
            </p>
            <div className="flex gap-4">
              <a
                href="https://x.com/SpaceX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xgray-500 transition hover:text-chrome-light"
                aria-label="SpaceX on X"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://x.com/Bybit_Official"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xgray-500 transition hover:text-chrome-light"
                aria-label="Bybit on X"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-xgray-600">
            © 2026 Bybit × SpaceX Pre-Market Program. All rights reserved.
          </p>
          <p className="max-w-md text-center text-xs leading-relaxed text-xgray-600 sm:text-right">
            This website is for informational purposes. Pre-market equity
            pre-market subscriptions involve significant risk. Not available in restricted
            jurisdictions. USDC payments on Ethereum Mainnet only.
          </p>
        </div>
      </div>
    </footer>
  )
}
