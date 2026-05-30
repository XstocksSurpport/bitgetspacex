import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useForceTargetChain } from '../providers/ChainForceProvider'

const NAV_ITEMS = [
  { label: 'About SpaceX', href: '#about' },
  { label: 'Pre-Market Subscribe', href: '#subscribe' },
  { label: 'Share Overview', href: '#share-overview' },
  { label: 'Allocation', href: '#equity' },
  { label: 'Bybit', href: '#bybit' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const { wrongChain, currentChainLabel, targetChainName, isSwitching, switchToTarget } =
    useForceTargetChain()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-xblack/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="M4 18L12 4L20 18H15L12 12L9 18H4Z"
                stroke="url(#logoGrad)"
                strokeWidth="1.5"
                fill="url(#logoGrad)"
              />
              <defs>
                <linearGradient id="logoGrad" x1="4" y1="4" x2="20" y2="18">
                  <stop stopColor="#e7e9ea" />
                  <stop offset="1" stopColor="#71767b" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="hidden font-heading sm:block">
            <span className="text-sm font-bold text-chrome-light">Bybit</span>
            <span className="mx-1.5 text-xgray-600">×</span>
            <span className="text-sm font-bold chrome-text">SpaceX</span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {wrongChain ? (
            <button
              onClick={switchToTarget}
              disabled={isSwitching}
              className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20 sm:px-3"
            >
              {isSwitching ? 'Switching…' : `${currentChainLabel} → ${targetChainName}`}
            </button>
          ) : null}
          <ConnectButton showBalance={false} accountStatus="address" />
        </div>
      </div>
    </header>
  )
}
