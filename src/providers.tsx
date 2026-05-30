import '@rainbow-me/rainbowkit/styles.css'
import './index.css'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit'
import { config, TARGET_CHAIN } from './config/wagmi'
import { ChainForceProvider } from './providers/ChainForceProvider'
import { ErrorBoundary } from './components/ErrorBoundary'
import App from './App'

const queryClient = new QueryClient()

export function AppProviders() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          locale="en-US"
          initialChain={TARGET_CHAIN}
          theme={darkTheme({
            accentColor: '#e7e9ea',
            accentColorForeground: '#000000',
            borderRadius: 'medium',
            fontStack: 'system',
          })}
          modalSize="compact"
        >
          <ChainForceProvider>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </ChainForceProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
