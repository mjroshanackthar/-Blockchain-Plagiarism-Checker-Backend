import hre from "hardhat";

async function main() {
  console.log("Deploying PlagiarismProof contract to Polygon Amoy...");

  const PlagiarismProof = await hre.ethers.getContractFactory("PlagiarismProof");
  const contract = await PlagiarismProof.deploy();

  await contract.waitForDeployment();

  const address = await contract.getAddress();
  
  console.log("\n✅ Contract deployed successfully!");
  console.log("📍 Contract Address:", address);
  console.log("\n🔗 View on PolygonScan:");
  console.log(`https://amoy.polygonscan.com/address/${address}`);
  console.log("\n📝 Add this to your .env file:");
  console.log(`CONTRACT_ADDRESS=${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
