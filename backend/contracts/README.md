# Smart Contract Deployment

## Deploy to Polygon Amoy Testnet

### Option 1: Remix IDE (Easiest)

1. Go to https://remix.ethereum.org
2. Create new file `PlagiarismProof.sol` and paste the contract code
3. Compile with Solidity 0.8.20+
4. Install MetaMask and switch to Polygon Amoy Testnet
   - Network: Polygon Amoy Testnet
   - RPC: https://rpc-amoy.polygon.technology
   - Chain ID: 80002
5. Get free test MATIC from https://faucet.polygon.technology
6. Deploy via "Injected Provider - MetaMask"
7. Copy deployed contract address to `.env` as `CONTRACT_ADDRESS`

### Option 2: Hardhat

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat init
# Follow prompts, then deploy
npx hardhat run scripts/deploy.js --network amoy
```

## Verify on PolygonScan

After deployment, verify your contract:
https://amoy.polygonscan.com/address/YOUR_CONTRACT_ADDRESS

## Contract Functions

- `registerSubmission(bytes32 hash, string teamName)` - Register new submission
- `getSubmission(bytes32 hash)` - Get submission details
- `markOriginal(bytes32 hash, bool isOriginal)` - Admin marks originality
- `exists(bytes32 hash)` - Check if hash registered
