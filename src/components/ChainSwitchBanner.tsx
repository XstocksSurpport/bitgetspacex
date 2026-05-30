import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useForceTargetChain } from '../providers/ChainForceProvider'
import { isUserRejectedMessage } from '../utils/locale'

export function ChainSwitchBanner() {
  const {
    wrongChain,
    currentChainLabel,
    targetChainName,
    isSwitching,
    switchError,
    switchToTarget,
  } = useForceTargetChain()

  if (!wrongChain) return null

  return (
    <div className="fixed inset-x-0 top-16 z-40 border-b border-amber-500/30 bg-amber-950/95 px-4 py-3 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-amber-100">
              Wrong network — currently on {currentChainLabel}
            </p>
            <p className="mt-0.5 text-xs text-amber-200/70">
              This site only works on Ethereum Mainnet. Switch network and
              approve in your wallet.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={switchToTarget}
              disabled={isSwitching}
              className="rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-400 disabled:opacity-50"
            >
              {isSwitching ? 'Confirm in wallet…' : `Switch to ${targetChainName}`}
            </button>
            <ConnectButton.Custom>
              {({ openConnectModal, mounted }) => {
                if (!mounted) return null
                return (
                  <button
                    onClick={openConnectModal}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-chrome-light transition hover:bg-white/10"
                  >
                    Reconnect
                  </button>
                )
              }}
            </ConnectButton.Custom>
          </div>
        </div>
        {switchError && (
          <p className="mt-2 text-center text-xs text-red-400 sm:text-left">
            {isUserRejectedMessage(switchError)
              ? 'Switch rejected. Open your wallet app, manually select Ethereum Mainnet, then refresh this page.'
              : switchError.slice(0, 180)}
          </p>
        )}
        {currentChainLabel === 'BNB Chain' && (
          <p className="mt-2 text-center text-xs text-amber-200/60 sm:text-left">
            Tip: If you use Binance Web3 Wallet, open the extension → Networks →
            select Ethereum, then refresh.
          </p>
        )}
      </div>
    </div>
  )
}
