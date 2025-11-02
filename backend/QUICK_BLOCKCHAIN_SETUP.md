# Quick Blockchain Setup (2 minutes)

## Step 1: Start Local Blockchain

Open a **NEW terminal** and run:
```bash
cd backend
npm run node
```

You'll see output like:
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

**KEEP THIS TERMINAL RUNNING!**

## Step 2: Deploy Contract

Open **ANOTHER terminal** and run:
```bash
cd backend
npm run deploy
```

You'll see:
```
Deploying PlagiarismProof contract...

✅ Contract deployed successfully!
📍 Contract Address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

## Step 3: Update .env

Copy the contract address and update `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27018/plagiarism

# Local Hardhat Network
POLYGON_RPC_URL=http://127.0.0.1:8545
PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
```

## Step 4: Restart Backend

In your backend terminal:
```bash
# Press Ctrl+C
npm start
```

## Done!

Now when you submit content:
- ✅ It will register on blockchain
- ✅ You'll get a real transaction hash
- ✅ "Verify on Blockchain" button will work
- ✅ Certificate will show blockchain TX

## Troubleshooting

**"Blockchain registration error"**
- Make sure `npm run node` is running in another terminal
- Check that CONTRACT_ADDRESS in .env matches deployed address

**"Failed to verify on blockchain"**
- Restart the blockchain: Stop `npm run node` and start again
- Redeploy: `npm run deploy`
- Update CONTRACT_ADDRESS in .env

## Current Status

Right now blockchain is **NOT running**, so:
- Submissions work but show "N/A" for blockchain TX
- Verification button won't work

To enable blockchain, follow steps above!
