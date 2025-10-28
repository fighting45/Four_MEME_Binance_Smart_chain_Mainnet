import { getTokenManagerV1 } from "four-flap-meme-sdk";
import "dotenv/config";

const rpcUrl = process.env.RPC_URL;
const tokenAddress = "0x9e5c4a6fa9a31ddf9614a0e49c18762cf0f84444";

const info = await getTokenManagerV1("BSC", rpcUrl);
console.log(info.interface);

function getBondingCurveProgress(supply, h) {
  const graduationPoint = 1_000_000_000 + h;
  const progress = (supply / graduationPoint) * 100;

  return Math.min(progress, 100).toFixed(2); // clamp to 100%
}

function getBondingCurvePrice(k, h, supply) {
  return k / (1_000_000_000 + h - supply) ** 2;
}

// Example:
const k = 1e18;
const h = 0n;
const supply = 500_000_000n;

console.log(
  "Price:",
  getBondingCurvePrice(Number(k), Number(h), Number(supply))
);
console.log(
  "Progress:",
  getBondingCurveProgress(Number(supply), Number(h)) + "%"
);
