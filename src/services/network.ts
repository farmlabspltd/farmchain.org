import { network } from "@/config/network";

export async function getNetworkStatus() {
  return {
    chainId: network.chainId,
    rpc: network.rpc,
    status: "Online",
  };
}