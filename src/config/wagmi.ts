import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { http } from 'wagmi'
import { mainnet } from 'wagmi/chains'

export const TARGET_CHAIN = mainnet
export const TARGET_CHAIN_ID = mainnet.id

/**
 * This dApp only supports Ethereum Mainnet (USDC pre-market subscription).
 * Do NOT include BSC/other chains here — wagmi will sync back to them
 * when the wallet reports chainChanged, causing "switch then jump back to BNB".
 * Users can still connect any EVM wallet; they must switch to Ethereum to proceed.
 */
export const config = getDefaultConfig({
  appName: 'Bybit × SpaceX Pre-Market',
  projectId: 'bybit-spacex-pre-market-subscription',
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(),
  },
  ssr: false,
})

// USDC on Ethereum Mainnet
export const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' as const
export const USDC_DECIMALS = 6

// Subscription treasury — replace with your production address
export const SUBSCRIPTION_TREASURY =
  '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' as const

export const MIN_SUBSCRIPTION_USDC = 1000
export const SUBSCRIPTION_DEADLINE = new Date('2026-06-12T23:59:59Z')

export const ERC20_ABI = [
  {
    type: 'function',
    name: 'balanceOf',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'allowance',
    stateMutability: 'view',
    inputs: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'approve',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    type: 'function',
    name: 'transfer',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
] as const

export const CHAIN_LABELS: Record<number, string> = {
  1: 'Ethereum',
  56: 'BNB Chain',
  137: 'Polygon',
  42161: 'Arbitrum',
  10: 'Optimism',
  8453: 'Base',
  43114: 'Avalanche',
}

export function getChainLabel(chainId: number | undefined) {
  if (chainId === undefined) return 'Unknown'
  return CHAIN_LABELS[chainId] ?? `Chain ${chainId}`
}
