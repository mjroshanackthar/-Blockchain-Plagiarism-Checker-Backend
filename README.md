# Blockchain-Powered Plagiarism Checker

A hybrid plagiarism detection system combining off-chain similarity analysis with on-chain proof of originality.

## Architecture

**Off-chain**: Node.js + MongoDB + Weaviate (text/code similarity detection)  
**On-chain**: Polygon Amoy Testnet (submission hash + timestamp storage)

## Features

- 🔍 Text/code plagiarism detection using embeddings
- 🧾 Blockchain proof of submission (SHA-256 hash + timestamp)
- 🔒 Tamper-proof originality verification
- 📜 Transparent audit trail for judges
- 💰 100% free stack (testnet + free tiers)

## Tech Stack

- **Backend**: Node.js, Express, MongoDB Atlas, Weaviate
- **Blockchain**: Solidity, Ethers.js, Polygon Amoy Testnet
- **Frontend**: React, Wagmi, RainbowKit, MetaMask
- **Storage**: MongoDB (metadata), IPFS (optional for large files)

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### 2. Deploy Smart Contract
```bash
cd backend/contracts
# Deploy via Remix IDE to Polygon Amoy Testnet
# Update CONTRACT_ADDRESS in .env
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Workflow

1. **Submit** → Upload text/code → Backend stores in MongoDB + computes SHA-256
2. **Register** → Hash pushed to blockchain via smart contract
3. **Detect** → Weaviate runs similarity check against existing submissions
4. **Verify** → Judges check blockchain timestamp to prove originality
5. **Certify** → Issue proof with transaction hash

## Environment Variables

```env
MONGODB_URI=your_mongodb_atlas_uri
WEAVIATE_URL=your_weaviate_instance
POLYGON_RPC_URL=https://rpc-amoy.polygon.technology
PRIVATE_KEY=your_wallet_private_key
CONTRACT_ADDRESS=deployed_contract_address
```

## Free Resources

- Polygon Amoy Faucet: https://faucet.polygon.technology
- MongoDB Atlas: Free 512MB cluster
- Weaviate Cloud: Free sandbox
- IPFS via Infura: Free 5GB

## License

MIT
