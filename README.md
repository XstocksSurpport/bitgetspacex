# Bybit × SpaceX Pre-Market Subscription

A single-page web application for SpaceX pre-market equity subscription via Bybit, with USDC payments on Ethereum Mainnet.

## Features

- **SpaceX company overview** — hero section with company stats and business lines
- **USDC pre-market subscription portal** — minimum 1,000 USDC, deadline June 12, 2026
- **Equity allocation tiers** — Pioneer, Orbital, Stellar, Galactic
- **Bybit exchange introduction** — platform features and stats
- **Contact section** — SpaceX & Bybit links and emails
- **Wallet connection** — RainbowKit with Ethereum Mainnet
- **Chain switch UI** — prompts switch to Ethereum Mainnet when on wrong network
- **X/Twitter-style UI** — black metallic dark theme

## Setup

```bash
npm install
npm run dev
```

## Configuration

Edit `src/config/wagmi.ts`:

- `SUBSCRIPTION_TREASURY` — replace with your production treasury address
- `projectId` — set a WalletConnect Cloud project ID for production (get one at https://cloud.walletconnect.com)

## Build

Production builds automatically obfuscate JavaScript output for basic code protection (dev mode is unaffected).

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS
- wagmi v2 + viem + RainbowKit
