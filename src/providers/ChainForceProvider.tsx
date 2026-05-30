import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useAccount, useChainId } from 'wagmi'
import { watchAccount } from '@wagmi/core'
import {
  config,
  TARGET_CHAIN,
  TARGET_CHAIN_ID,
  getChainLabel,
} from '../config/wagmi'
import {
  forceEthereumChain,
  isUserRejectedError,
} from '../utils/forceEthereumChain'

type ChainForceContextValue = {
  wrongChain: boolean
  currentChainId: number
  currentChainLabel: string
  targetChainName: string
  isSwitching: boolean
  switchError: string | null
  switchToTarget: () => Promise<void>
}

const ChainForceContext = createContext<ChainForceContextValue | null>(null)

const AUTO_SWITCH_COOLDOWN_MS = 3000

export function ChainForceProvider({ children }: { children: ReactNode }) {
  const { isConnected } = useAccount()
  const chainId = useChainId()
  const [isSwitching, setIsSwitching] = useState(false)
  const [switchError, setSwitchError] = useState<string | null>(null)
  const switchingRef = useRef(false)
  const lastAutoSwitchRef = useRef(0)

  const wrongChain = isConnected && chainId !== TARGET_CHAIN_ID

  const switchToTarget = useCallback(async () => {
    if (switchingRef.current) return
    switchingRef.current = true
    setSwitchError(null)
    setIsSwitching(true)
    try {
      await forceEthereumChain()
    } catch (err) {
      if (isUserRejectedError(err)) {
        setSwitchError(
          'Network switch rejected. Please approve Ethereum Mainnet in your wallet popup.',
        )
      } else {
        setSwitchError(
          err instanceof Error ? err.message : 'Failed to switch network',
        )
      }
    } finally {
      switchingRef.current = false
      setIsSwitching(false)
    }
  }, [])

  const autoSwitch = useCallback(() => {
    const now = Date.now()
    if (now - lastAutoSwitchRef.current < AUTO_SWITCH_COOLDOWN_MS) return
    lastAutoSwitchRef.current = now
    void switchToTarget()
  }, [switchToTarget])

  // Auto switch once when wallet connects on wrong chain
  useEffect(() => {
    if (!isConnected || chainId === TARGET_CHAIN_ID) return
    autoSwitch()
  }, [isConnected, chainId, autoSwitch])

  // Watch account connect events
  useEffect(() => {
    const unwatch = watchAccount(config, {
      onChange(account, prev) {
        const justConnected = account.isConnected && !prev.isConnected
        const wrong =
          account.isConnected && account.chainId !== TARGET_CHAIN_ID
        if (justConnected && wrong) {
          autoSwitch()
        }
      },
    })
    return unwatch
  }, [autoSwitch])

  const value: ChainForceContextValue = {
    wrongChain,
    currentChainId: chainId,
    currentChainLabel: getChainLabel(chainId),
    targetChainName: TARGET_CHAIN.name,
    isSwitching,
    switchError,
    switchToTarget,
  }

  return (
    <ChainForceContext.Provider value={value}>{children}</ChainForceContext.Provider>
  )
}

export function useForceTargetChain() {
  const ctx = useContext(ChainForceContext)
  if (!ctx) {
    throw new Error('useForceTargetChain must be used within ChainForceProvider')
  }
  return ctx
}
