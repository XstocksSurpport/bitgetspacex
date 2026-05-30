import { useState, useMemo } from 'react'
import {
  useAccount,
  useReadContract,
  useWriteContract,
} from 'wagmi'
import { waitForTransactionReceipt } from 'wagmi/actions'
import { parseUnits, formatUnits } from 'viem'
import {
  USDC_ADDRESS,
  USDC_DECIMALS,
  SUBSCRIPTION_TREASURY,
  MIN_SUBSCRIPTION_USDC,
  SUBSCRIPTION_DEADLINE,
  ERC20_ABI,
  TARGET_CHAIN_ID,
  config,
} from '../config/wagmi'
import { SPACEX_SHARE_PRICE } from '../config/spacex'
import { useForceTargetChain } from '../providers/ChainForceProvider'
import { formatNumber, isUserRejectedMessage, toEnglishErrorMessage } from '../utils/locale'

type TxStep = 'idle' | 'approving' | 'transferring' | 'success' | 'error'

export function Subscription() {
  const { address, isConnected, chainId } = useAccount()
  const { wrongChain, targetChainName, currentChainLabel, isSwitching, switchError, switchToTarget } =
    useForceTargetChain()

  const [amount, setAmount] = useState(String(MIN_SUBSCRIPTION_USDC))
  const [txStep, setTxStep] = useState<TxStep>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const isExpired = useMemo(() => new Date() > SUBSCRIPTION_DEADLINE, [])
  const parsedAmount = useMemo(() => {
    try {
      return parseUnits(amount || '0', USDC_DECIMALS)
    } catch {
      return 0n
    }
  }, [amount])

  const estimatedShares = useMemo(() => {
    const num = parseFloat(amount)
    if (!num || num <= 0) return null
    return (num / SPACEX_SHARE_PRICE).toFixed(2)
  }, [amount])

  const minAmount = parseUnits(String(MIN_SUBSCRIPTION_USDC), USDC_DECIMALS)
  const isValidAmount = parsedAmount >= minAmount

  const { data: balance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: TARGET_CHAIN_ID,
    query: { enabled: !!address && !wrongChain },
  })

  const { data: allowance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: address ? [address, SUBSCRIPTION_TREASURY] : undefined,
    chainId: TARGET_CHAIN_ID,
    query: { enabled: !!address && !wrongChain },
  })

  const { writeContractAsync } = useWriteContract()

  const needsApproval = allowance !== undefined && allowance < parsedAmount
  const hasEnoughBalance = balance !== undefined && balance >= parsedAmount

  const timeLeft = useMemo(() => {
    const diff = SUBSCRIPTION_DEADLINE.getTime() - Date.now()
    if (diff <= 0) return 'Closed'
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    return `${days}d ${hours}h remaining`
  }, [])

  async function handleSubscribe() {
    if (!address || !isValidAmount || isExpired) return
    setErrorMsg('')

    try {
      if (needsApproval) {
        setTxStep('approving')
        const approveHash = await writeContractAsync({
          address: USDC_ADDRESS,
          abi: ERC20_ABI,
          functionName: 'approve',
          args: [SUBSCRIPTION_TREASURY, parsedAmount],
          chainId: TARGET_CHAIN_ID,
        })
        await waitForTransactionReceipt(config, { hash: approveHash })
      }

      setTxStep('transferring')
      await writeContractAsync({
        address: USDC_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'transfer',
        args: [SUBSCRIPTION_TREASURY, parsedAmount],
        chainId: TARGET_CHAIN_ID,
      })

      setTxStep('success')
    } catch (err) {
      setTxStep('error')
      const raw = err instanceof Error ? err.message : 'Transaction failed'
      setErrorMsg(toEnglishErrorMessage(raw))
    }
  }

  const isProcessing = txStep === 'approving' || txStep === 'transferring'

  return (
    <section id="subscribe" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="section-label mb-3">Pre-Market Subscription Portal</p>
          <h2 className="text-3xl font-bold text-chrome-light md:text-4xl">
            Pre-Market Subscribe with USDC
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xgray-400">
            Connect your wallet, then switch to Ethereum Mainnet to complete
            pre-market subscription with USDC. Minimum 1,000 USDC (~{Math.ceil(1000 / SPACEX_SHARE_PRICE)} shares
            at ${SPACEX_SHARE_PRICE}/share).
          </p>
        </div>

        <div className="mx-auto max-w-lg">
          <div className="metal-card p-8">
            <div className="relative space-y-6">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                <span className="text-sm text-xgray-500">Network</span>
                <span className="flex items-center gap-2 text-sm font-semibold text-chrome-light">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  Ethereum Mainnet
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                <span className="text-sm text-xgray-500">Token</span>
                <span className="text-sm font-semibold text-chrome-light">
                  USDC · ERC-20
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                <span className="text-sm text-xgray-500">Share Price</span>
                <span className="text-sm font-semibold text-chrome-light">
                  ${SPACEX_SHARE_PRICE} USDC / share
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                <span className="text-sm text-xgray-500">Minimum</span>
                <span className="text-sm font-semibold text-chrome-light">
                  {formatNumber(MIN_SUBSCRIPTION_USDC)} USDC
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                <span className="text-sm text-xgray-500">Deadline</span>
                <span className="text-sm font-semibold text-chrome-light">
                  June 12, 2026 · 23:59 UTC
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
                <span className="text-sm text-emerald-400/80">Status</span>
                <span className="text-sm font-semibold text-emerald-300">
                  {isExpired ? 'Pre-Market Subscription Closed' : timeLeft}
                </span>
              </div>

              <div>
                <label
                  htmlFor="amount"
                  className="mb-2 block text-sm font-medium text-xgray-400"
                >
                  Pre-Market Subscription Amount (USDC)
                </label>
                <div className="relative">
                  <input
                    id="amount"
                    type="number"
                    min={MIN_SUBSCRIPTION_USDC}
                    step="100"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    disabled={!isConnected || wrongChain || isExpired}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3.5 pr-16 text-lg font-semibold text-chrome-light outline-none transition focus:border-white/30 disabled:opacity-50"
                    placeholder={String(MIN_SUBSCRIPTION_USDC)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-xgray-500">
                    USDC
                  </span>
                </div>
                {estimatedShares && isValidAmount && (
                  <p className="mt-2 text-xs text-emerald-400/90">
                    ≈ {estimatedShares} SPCX shares at ${SPACEX_SHARE_PRICE}/share
                  </p>
                )}
                {amount && !isValidAmount && (
                  <p className="mt-2 text-xs text-red-400">
                    Minimum pre-market subscription is {formatNumber(MIN_SUBSCRIPTION_USDC)} USDC
                  </p>
                )}
                {balance !== undefined && isConnected && !wrongChain && (
                  <p className="mt-2 text-xs text-xgray-500">
                    Balance: {formatUnits(balance, USDC_DECIMALS)} USDC
                  </p>
                )}
              </div>

              {!isConnected ? (
                <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-xgray-400">
                  Connect your wallet using the button in the top-right corner to
                  start pre-market subscription.
                </p>
              ) : wrongChain ? (
                <div className="space-y-3">
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-200">
                    Your wallet is on <strong>{currentChainLabel}</strong>.
                    Open your wallet, switch to Ethereum Mainnet, and approve
                    the network change.
                  </div>
                  <button
                    onClick={switchToTarget}
                    disabled={isSwitching}
                    className="btn-primary w-full"
                  >
                    {isSwitching
                      ? 'Confirm switch in wallet…'
                      : `Switch to ${targetChainName}`}
                  </button>
                  {switchError && (
                    <p className="text-center text-xs text-red-400">
                      {isUserRejectedMessage(switchError)
                        ? 'You rejected the switch. Please try again or click the network name in the top-right wallet button.'
                        : switchError.slice(0, 150)}
                    </p>
                  )}
                </div>
              ) : isExpired ? (
                <button disabled className="btn-primary w-full">
                  Pre-Market Subscription Closed
                </button>
              ) : (
                <button
                  onClick={handleSubscribe}
                  disabled={
                    !isValidAmount ||
                    !hasEnoughBalance ||
                    isProcessing ||
                    chainId !== TARGET_CHAIN_ID
                  }
                  className="btn-primary w-full"
                >
                  {isProcessing
                    ? txStep === 'approving'
                      ? 'Approving USDC…'
                      : 'Processing Pre-Market Subscription…'
                    : needsApproval
                      ? `Approve & Pre-Market Subscribe ${amount} USDC`
                      : `Pre-Market Subscribe ${amount} USDC`}
                </button>
              )}

              {isConnected && !wrongChain && !hasEnoughBalance && isValidAmount && (
                <p className="text-center text-xs text-red-400">
                  Insufficient USDC balance on Ethereum
                </p>
              )}

              {txStep === 'success' && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-center text-sm text-emerald-300">
                  Pre-market subscription submitted successfully. Allocation details will be
                  sent to your connected wallet address.
                </div>
              )}

              {txStep === 'error' && errorMsg && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-xs text-red-300">
                  {errorMsg.slice(0, 200)}
                </div>
              )}
            </div>
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-xgray-600">
            By completing pre-market subscription, you acknowledge that this is a pre-market equity
            allocation program subject to regulatory approval and final terms.
            USDC transfers are processed on Ethereum Mainnet (Chain ID: 1).
          </p>
        </div>
      </div>
    </section>
  )
}
