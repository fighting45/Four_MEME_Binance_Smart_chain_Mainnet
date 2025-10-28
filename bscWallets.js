// createBscWallets.js
import { ethers } from "ethers";
import bs58 from "bs58";
import fs from "fs";

function createBscWallets(count = 40) {
  const wallets = [];

  for (let i = 0; i < count; i++) {
    const wallet = ethers.Wallet.createRandom();
    const base58 = bs58.encode(Buffer.from(wallet.privateKey.slice(2), "hex"));
    wallets.push({
      address: wallet.address,
      privateKey: base58,
    });
  }

  // Save to JSON file
  fs.writeFileSync("bsc_wallets.json", JSON.stringify(wallets, null, 2));

  console.log(
    `✅ ${count} BSC wallets generated and saved to bsc_wallets.json`
  );
}

// Run the function
createBscWallets();
