import {
  getBlockNumber,
  getChainId,
  getGasPrice,
  getLatestBlock,
} from "@/lib/rpc/farmchain";

export async function GET() {
  try {
    const [
      blockHeight,
      chainId,
      gasPrice,
      latestBlock,
    ] = await Promise.all([
      getBlockNumber(),
      getChainId(),
      getGasPrice(),
      getLatestBlock(),
    ]);

    return Response.json({
      status: "online",

      blockHeight,

      chainId,

      gasPrice,

      latestBlock: {
        number: parseInt(
          latestBlock.number,
          16
        ),

        timestamp: parseInt(
          latestBlock.timestamp,
          16
        ),

        hash: latestBlock.hash,
      },

      network: "Farm Chain",

      token: "FMC",

      consensus: "IBFT",

      blockTime: "10 sec",
    });

  } catch (error) {
    console.error(
      "Farm Chain network API error:",
      error
    );

    return Response.json(
      {
        status: "offline",
        error: "Unable to connect to Farm Chain RPC",
      },
      {
        status: 503,
      }
    );
  }
}