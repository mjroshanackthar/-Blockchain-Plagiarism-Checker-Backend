# Local Blockchain Setup (No Faucets Needed!)

## Quick Start - Test Locally

### Step 1: Start Local Hardhat Network

Open a **new terminal** and run:
```bash
cd backend
npm run node
```

This starts a local blockchain with:
- 20 test accounts with 10,000 ETH each
- Instant transactions (no waiting)
- No faucets or real money needed

**Keep this terminal running!**

### Step 2: Deploy Contract Locally

Open **another terminal** and run:
```bash
cd backend
npm run deploy
```

This will:
- Deploy PlagiarismProof.sol to your local network
- Show you the contract address
- Give you a test private key

### Step 3: Update .env

Copy the contract address from deployment output:
```
CONTRACT_ADDRESS=0x_your_local_contract_address
```

Copy one of the test private keys from the Hardhat node terminal:
```
PRIVATE_KEY=0x_test_private_key_from_hardhat_node
```

Update RPC URL in `.env`:
```
POLYGON_RPC_URL=http://127.0.0.1:8545
```

### Step 4: Restart Backend

```bash
npm start
```

Done! Your plagiarism checker now has blockchain features working locally.

## For Production (Later)

When ready to deploy to real Polygon Amoy testnet:

1. Get test MATIC from: https://www.alchemy.com/faucets/polygon-amoy
2. Add your MetaMask private key to `.env`
3. Run: `npm run deploy:amoy`
4. Update CONTRACT_ADDRESS in `.env`

## Benefits of Local Testing

✅ No faucets needed
✅ Instant transactions
✅ Unlimited test funds
✅ Perfect for development
✅ Free forever
