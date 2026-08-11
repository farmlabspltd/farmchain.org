const RPC_URL = process.env.NEXT_PUBLIC_FARMCHAIN_RPC_URL;

export interface FarmChainBlock {
  number: string;
  timestamp: string;
  hash: string;
}

interface JsonRpcResponse<T> {
  jsonrpc: string;
  id: number;
  result?: T;
  error?: {
    code: number;
    message: string;
  };
}

async function rpcCall<T>(
  method: string,
  params: unknown[] = []
): Promise<T> {
  if (!RPC_URL) {
    throw new Error(
      "NEXT_PUBLIC_FARMCHAIN_RPC_URL is not configured"
    );
  }

  const response = await fetch(RPC_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: Date.now(),
      method,
      params,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Farm Chain RPC returned HTTP ${response.status}`
    );
  }

  const data =
    (await response.json()) as JsonRpcResponse<T>;

  if (data.error) {
    throw new Error(data.error.message);
  }

  if (data.result === undefined) {
    throw new Error("Farm Chain RPC returned no result");
  }

  return data.result;
}

export async function getBlockNumber(): Promise<number> {
  const result = await rpcCall<string>("eth_blockNumber");

  return parseInt(result, 16);
}

export async function getChainId(): Promise<number> {
  const result = await rpcCall<string>("eth_chainId");

  return parseInt(result, 16);
}

export async function getGasPrice(): Promise<string> {
  const result = await rpcCall<string>("eth_gasPrice");

  return result;
}

export async function getLatestBlock(): Promise<FarmChainBlock> {
  const result = await rpcCall<FarmChainBlock>(
    "eth_getBlockByNumber",
    ["latest", false]
  );

  return result;
}