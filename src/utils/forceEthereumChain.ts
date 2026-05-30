import { getAccount, switchChain } from '@wagmi/core'
import { config, TARGET_CHAIN_ID } from '../config/wagmi'

const ETH_CHAIN_HEX = '0x1'

type EthereumProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
  on?: (event: string, handler: (...args: unknown[]) => void) => void
  removeListener?: (event: string, handler: (...args: unknown[]) => void) => void
  providers?: EthereumProvider[]
  isMetaMask?: boolean
  isBinance?: boolean
}

function getEthereumProviders(): EthereumProvider[] {
  if (typeof window === 'undefined') return []
  const eth = (window as Window & { ethereum?: EthereumProvider }).ethereum
  if (!eth) return []
  if (eth.providers?.length) return eth.providers
  return [eth]
}

function isChainNotAddedError(err: unknown) {
  if (!err || typeof err !== 'object') return false
  const e = err as { code?: number; message?: string }
  return (
    e.code === 4902 ||
    e.message?.toLowerCase().includes('unrecognized chain') ||
    e.message?.toLowerCase().includes('chain has not been added')
  )
}

async function switchViaProvider(provider: EthereumProvider) {
  try {
    await provider.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: ETH_CHAIN_HEX }],
    })
    return true
  } catch (err) {
    if (!isChainNotAddedError(err)) throw err

    await provider.request({
      method: 'wallet_addEthereumChain',
      params: [
        {
          chainId: ETH_CHAIN_HEX,
          chainName: 'Ethereum Mainnet',
          nativeCurrency: {
            name: 'Ether',
            symbol: 'ETH',
            decimals: 18,
          },
          rpcUrls: ['https://eth.llamarpc.com', 'https://rpc.ankr.com/eth'],
          blockExplorerUrls: ['https://etherscan.io'],
        },
      ],
    })
    return true
  }
}

async function switchViaWagmi() {
  await switchChain(config, { chainId: TARGET_CHAIN_ID })
  return true
}

/** Force wallet to Ethereum — tries wagmi then every injected provider */
export async function forceEthereumChain(): Promise<boolean> {
  const account = getAccount(config)
  if (!account.isConnected) return false

  let lastError: unknown

  try {
    await switchViaWagmi()
    if (getAccount(config).chainId === TARGET_CHAIN_ID) return true
  } catch (err) {
    lastError = err
  }

  for (const provider of getEthereumProviders()) {
    try {
      await switchViaProvider(provider)
      return true
    } catch (err) {
      lastError = err
    }
  }

  if (lastError) throw lastError
  return getAccount(config).chainId === TARGET_CHAIN_ID
}

export function isUserRejectedError(err: unknown) {
  if (!err || typeof err !== 'object') return false
  const e = err as { code?: number; message?: string }
  const msg = e.message ?? ''
  return (
    e.code === 4001 ||
    msg.toLowerCase().includes('user rejected') ||
    msg.toLowerCase().includes('user denied') ||
    msg.includes('用户拒绝') ||
    msg.includes('拒绝了请求')
  )
}
