# fourmeme-bsc-scripts

Node.js scripts to interact with the **[Four.meme](https://four.meme/)** platform on **Binance Smart Chain**.

## Features

- Generate BSC wallets (`createBscWallets.js`)
- Airdrop testnet BNB to wallets (`airdropTestBnb.js`)
- Simulate token buys/sells using `four-flap-meme-sdk`
- Calculate bonding curve price and progress (`bondingCurve.js`)

## Setup

```bash
npm install
cp .env.example .env
```

Add your RPC URL to `.env`.

## Usage

```bash
# Generate wallets
node scripts/createBscWallets.js

# Airdrop test BNB
node scripts/airdropTestBnb.js

# Simulate buy
node scripts/buy.js

# Simulate sell
node scripts/sell.js

# Calculate bonding curve
node scripts/bondingCurve.js
```

## Notes

- Uses **ethers.js** + **four-flap-meme-sdk**
- Supports BSC testnet and mainnet
- All outputs are logged to console or saved in JSON files

```

```
