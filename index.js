import { FlapPortal } from "four-flap-meme-sdk";
import "dotenv/config";

try {
  const portal = new FlapPortal({
    chain: "BSC",
    rpcUrl: process.env.RPC_URL,
  });

  const tokenAddress = "0x920a9d25fa7dd0902de465fb7ff48474910b4444";
  const state = await portal.getTokenV5(
    "0x920a9d25fa7dd0902de465fb7ff48474910b4444"
  );
  console.log(state);
  // computePriceAndProgress returns { price, progress }
  // progress is normalized 0.0000 -> 1.0000 (0% -> 100%)
  const { price, progress } = portal.computePriceAndProgress(state);

  console.log("price (native per token):", price);
  console.log("progress (0..1):", progress);
  console.log("progress %:", (Number(progress) * 100).toFixed(2) + "%");
} catch (err) {
  console.error(err);
}
