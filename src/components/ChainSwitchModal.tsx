import { useForceTargetChain } from '../providers/ChainForceProvider'

export function ChainSwitchModal() {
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="metal-card w-full max-w-md p-8">
        <div className="relative text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10">
            {isSwitching ? (
              <svg
                className="h-7 w-7 animate-spin text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            ) : (
              <span className="text-2xl">⚠</span>
            )}
          </div>

          <h3 className="text-xl font-bold text-chrome-light">
            Switch to Ethereum Mainnet
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-xgray-400">
            Connected on <strong className="text-amber-300">{currentChainLabel}</strong>.
            This site auto-switches to <strong className="text-chrome-light">{targetChainName}</strong>{' '}
            for USDC pre-market subscription. Check your wallet for the approval popup.
          </p>

          {isSwitching && (
            <p className="mt-4 text-sm font-medium text-amber-300">
              Waiting for wallet approval…
            </p>
          )}

          {switchError && (
            <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {switchError}
            </p>
          )}

          <button
            onClick={switchToTarget}
            disabled={isSwitching}
            className="btn-primary mt-6 w-full"
          >
            {isSwitching ? 'Switching…' : 'Switch Network Now'}
          </button>

          <p className="mt-4 text-xs text-xgray-600">
            If no popup appears, open your wallet manually and select Ethereum Mainnet.
          </p>
        </div>
      </div>
    </div>
  )
}
