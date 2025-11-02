# Blockchain Setup Guide (Hardhat)

## Step 1: Get MetaMask Private Key

1. Install MetaMask: https://metamask.io
2. Create wallet (save seed phrase!)
3. Click 3 dots → Account Details → Export Private Key
4. Copy the private key (starts with 0x...)
5. Add to `backend/.env`:
   ```
   PRIVATE_KEY=0xyour_private_key_here
   ```

## Step 2: Get Free Test MATIC (Alternative Faucets)

Try these faucets (no login required):

**Option 1: Alchemy Faucet**
- https://www.alchemy.com/faucets/polygon-amoy
- Paste your wallet address
- Get 0.5 test MATIC instantly

**Option 2: QuickNode Faucet**
- https://faucet.quicknode.com/polygon/amoy
- Paste wallet address
- Click "Continue"

**Option 3: POL Faucet**
- https://faucet.polygon.technology
- If login issues, try incognito mode or different browser

## Step 3: Deploy Contract with Hardhat

```bash
cd backend
npx hardhat run scripts/deploy.js --network amoy
```

This will:
- Deploy PlagiarismProof.sol to Polygon Amoy
- Show you the contract address
- Give you the PolygonScan link

## Step 4: Update .env

Copy the contract address from deployment output:
```
CONTRACT_ADDRESS=0x_your_deployed_contract_address
```

## Step 5: Restart Backend

```bash
npm start
```

Now blockchain features are active! Every submission will be registered on-chain.

## Verify on PolygonScan

Visit: https://amoy.polygonscan.com/address/YOUR_CONTRACT_ADDRESS

You'll see all transactions and submissions!

## Troubleshooting

**"Insufficient funds"**
- Get more test MATIC from faucets above

**"Network error"**
- Check POLYGON_RPC_URL in .env
- Try: https://rpc-amoy.polygon.technology

**"Private key error"**
- Make sure it starts with 0x
- No spaces or quotes in .env file
