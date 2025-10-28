import { tryBuy } from "four-flap-meme-sdk";
import "dotenv/config";
const rpcUrl = process.env.RPC_URL;
const tokenAddress = "0x9e5c4a6fa9a31ddf9614a0e49c18762cf0f84444";
const amount = 10000n * 10n ** 18n;
// Buy specific token amount

const estimate = await tryBuy("BSC", rpcUrl, tokenAddress, amount, 0);

console.log(estimate);
