import { notFound } from "next/navigation";
import ArticleShell from "../../components/ArticleShell";
import { docsNavigation } from "../../data/navigation";

export function generateStaticParams() {
  return docsNavigation.flatMap(group => group.items.map(item => ({ slug: item.href.split("/").filter(Boolean) })));
}

export default async function DocumentationPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = "/" + slug.join("/");
  const item = docsNavigation.flatMap(group => group.items).find(entry => entry.href === path);
  if (!item) notFound();

  const content = path === "/introduction" ? (
    <>
      <p>Farm Chain is an enterprise blockchain platform designed to support agriculture, supply chain, tokenization and Web3 applications. It provides an EVM-compatible blockchain infrastructure built on Polygon Edge.</p>
      <div className="info-box"><strong>Farm Chain Mainnet</strong><p>Farm Chain mainnet uses Chain ID 165, the native FMC token, IBFT consensus and a configured block time of 10 seconds.</p></div>
      <h2 id="vision">Vision and Objectives</h2>
      <p>Farm Chain aims to provide blockchain infrastructure for agricultural and enterprise applications. Its objective is to support transparent digital interactions, blockchain-based application development and tokenization across relevant sectors.</p>
      <h2 id="technology">Blockchain Technology</h2>
      <p>Farm Chain is built on Polygon Edge, a framework for developing Ethereum-compatible blockchain networks. This foundation provides the technology for operating an EVM-compatible network and supporting Ethereum-oriented development tools.</p>
      <h2 id="evm">EVM Compatibility</h2>
      <p>Farm Chain is EVM-compatible. Developers can build and deploy compatible smart contracts and interact with the network through Ethereum JSON-RPC interfaces and supported development tools.</p>
      <h2 id="consensus">IBFT Consensus</h2>
      <p>Farm Chain uses Istanbul Byzantine Fault Tolerance (IBFT) as its consensus mechanism. IBFT is a Byzantine fault-tolerant consensus protocol designed to coordinate block production among participating validators.</p>
      <h2 id="token">Native Token: FMC</h2>
      <p>FMC is the native token of Farm Chain. The network configuration specifies 18 decimal places for the token.</p>
      <h2 id="network">Mainnet Network Parameters</h2>
      <p>The following values are the official network configuration supplied for Farm Chain.</p>
      <table><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td>Network</td><td>Farm Chain</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Native token</td><td>FMC</td></tr><tr><td>Token decimals</td><td>18</td></tr><tr><td>Consensus</td><td>IBFT</td></tr><tr><td>Block time</td><td>10 seconds</td></tr><tr><td>RPC endpoint</td><td>https://rpc.fmcscan.com</td></tr><tr><td>Block explorer</td><td>https://fmcscan.com</td></tr></tbody></table>
      <h2 id="ecosystem">Farm Chain Ecosystem</h2>
      <p>The Farm Chain ecosystem includes blockchain infrastructure and applications intended to support users, developers, validators and enterprise use cases.</p>
      <ul><li><strong>Farm Chain Network:</strong> The underlying EVM-compatible blockchain.</li><li><strong>FMCScan:</strong> The blockchain explorer for inspecting network activity and blockchain data.</li><li><strong>FarmSwap:</strong> A decentralised exchange project being developed for the Farm Chain ecosystem.</li><li><strong>Farm Wallet:</strong> A wallet application project for interacting with blockchain networks.</li></ul>
      <h2 id="getting-started">Explore the Documentation</h2>
      <p>Continue with the <a href="/quickstart">Quickstart guide</a> to learn how to connect to Farm Chain. Developers can explore the <a href="/developers">Developer Documentation</a>, while infrastructure operators can visit the <a href="/nodes/requirements">Node Operator guides</a> and <a href="/validators">Validator documentation</a>.</p>
      <h2 id="official-resources">Official Resources</h2>
      <ul><li><a href="https://farmchain.org" target="_blank" rel="noreferrer">Farm Chain Website</a></li><li><a href="https://fmcscan.com" target="_blank" rel="noreferrer">FMCScan Explorer</a></li><li><a href="https://rpc.fmcscan.com" target="_blank" rel="noreferrer">Farm Chain RPC Endpoint</a></li><li><a href="https://github.com/farmlabspltd" target="_blank" rel="noreferrer">Farm Labs GitHub</a></li></ul>
    </>
  ) : path === "/quickstart" ? (
    <>
      <p>This guide explains how to connect a wallet to Farm Chain Mainnet. You will add the network to MetaMask using the official network settings and verify the connection.</p>
      <div className="info-box"><strong>Before you begin</strong><p>Install MetaMask from its official website. Never share your recovery phrase or private keys with anyone. Farm Chain documentation will never ask you to disclose them.</p></div>
      <h2 id="network-details">1. Farm Chain Mainnet Details</h2>
      <p>Use the following values when adding Farm Chain as a custom network in your wallet.</p>
      <table><thead><tr><th>Setting</th><th>Value</th></tr></thead><tbody><tr><td>Network Name</td><td>Farm Chain</td></tr><tr><td>New RPC URL</td><td>https://rpc.fmcscan.com</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Currency Symbol</td><td>FMC</td></tr><tr><td>Block Explorer URL</td><td>https://fmcscan.com</td></tr></tbody></table>
      <h2 id="install-wallet">2. Install MetaMask</h2>
      <p>If MetaMask is not already installed, obtain the browser extension or mobile application from the <a href="https://metamask.io/" target="_blank" rel="noreferrer">official MetaMask website</a>. Follow its setup instructions to create a wallet or import an existing wallet securely.</p>
      <h2 id="add-network">3. Add Farm Chain to MetaMask</h2>
      <ol><li>Open MetaMask and unlock your wallet.</li><li>Open the network selector at the top of the wallet.</li><li>Choose the option to add a custom network.</li><li>Enter the Farm Chain Mainnet details from the table above.</li><li>Check that the Chain ID is exactly <strong>165</strong> and the RPC URL is <strong>https://rpc.fmcscan.com</strong>.</li><li>Save the network and select Farm Chain.</li></ol>
      <h2 id="verify-connection">4. Verify Your Connection</h2>
      <p>After selecting Farm Chain, open the <a href="https://fmcscan.com" target="_blank" rel="noreferrer">FMCScan block explorer</a> to inspect the network. Confirm that the wallet displays Farm Chain and Chain ID 165. You can also check a public wallet address or transaction on the explorer.</p>
      <h2 id="native-token">5. Native Token and Gas</h2>
      <p>FMC is the native currency configured for Farm Chain. The network configuration specifies 18 token decimal places. EVM transactions require the network's native currency to pay applicable transaction fees. Make sure you understand the transaction and fee details before approving any transaction.</p>
      <h2 id="rpc-access">6. RPC Endpoint</h2>
      <p>Applications and compatible development tools can connect to Farm Chain through its configured JSON-RPC endpoint:</p>
      <pre><code>https://rpc.fmcscan.com</code></pre>
      <p>The endpoint is used to communicate with the blockchain. Availability, access limits and supported methods may depend on the RPC service.</p>
      <h2 id="security">7. Wallet Security</h2>
      <ul><li>Download wallet software only from its official source.</li><li>Never share your seed phrase or private keys.</li><li>Verify the network name, Chain ID and RPC endpoint before connecting.</li><li>Check the recipient address and transaction details before signing.</li><li>Do not trust unsolicited messages promising free FMC tokens or guaranteed returns.</li></ul>
      <h2 id="next-steps">8. Next Steps</h2>
      <ul><li><a href="/network/overview">Network Overview</a> — learn about the Farm Chain network.</li><li><a href="/network/parameters">Mainnet Parameters</a> — review network configuration.</li><li><a href="/network/rpc">RPC Endpoints</a> — learn about RPC connectivity.</li><li><a href="/developers">Developer Overview</a> — begin building applications.</li><li><a href="/api">JSON-RPC API Reference</a> — explore blockchain API methods.</li></ul>
    </>
  ) : path === "/network/connect" ? (
    <>
      <p>This guide explains how applications and wallets connect to Farm Chain Mainnet through its Ethereum-compatible JSON-RPC interface.</p>
      <div className="info-box"><strong>Official Mainnet RPC</strong><p>https://rpc.fmcscan.com</p><p>Chain ID: 165 | Native currency: FMC</p></div>
      <h2 id="connection-settings">1. Connection Settings</h2>
      <table><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td>Network</td><td>Farm Chain</td></tr><tr><td>RPC URL</td><td>https://rpc.fmcscan.com</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Currency</td><td>FMC</td></tr><tr><td>Explorer</td><td>https://fmcscan.com</td></tr></tbody></table>
      <h2 id="wallet-connection">2. Connect a Wallet</h2>
      <ol><li>Open your EVM-compatible wallet.</li><li>Add a custom network using the settings above.</li><li>Verify that the Chain ID is 165.</li><li>Save and select Farm Chain.</li><li>Use FMCScan to inspect network activity.</li></ol>
      <h2 id="rpc-protocol">3. JSON-RPC Protocol</h2>
      <p>Farm Chain exposes an Ethereum-compatible JSON-RPC endpoint. Clients send JSON-RPC requests using HTTP POST with a JSON request body. The following example requests the network chain ID.</p>
      <pre><code>{`curl -X POST https://rpc.fmcscan.com -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","method":"eth_chainId","params":[],"id":1}'`}</code></pre>
      <p>The expected chain ID result is <code>0xa5</code>, which is hexadecimal for decimal 165. Confirm the returned result when testing the endpoint.</p>
      <h2 id="block-height">4. Check the Latest Block</h2>
      <p>Use <code>eth_blockNumber</code> to request the latest block number known to the RPC endpoint.</p>
      <pre><code>{`curl -X POST https://rpc.fmcscan.com -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":2}'`}</code></pre>
      <p>The result is returned as a hexadecimal quantity. The value may change as new blocks are produced.</p>
      <h2 id="javascript-example">5. JavaScript Connection Example</h2>
      <p>The following browser-side example uses the standard Fetch API to request the chain ID. It does not require a wallet private key.</p>
      <pre><code>{`const response = await fetch("https://rpc.fmcscan.com", {` + "`n" + `  method: "POST",` + "`n" + `  headers: { "Content-Type": "application/json" },` + "`n" + `  body: JSON.stringify({` + "`n" + `    jsonrpc: "2.0",` + "`n" + `    method: "eth_chainId",` + "`n" + `    params: [],` + "`n" + `    id: 1,` + "`n" + `  }),` + "`n" + `});` + "`n" + `const data = await response.json();` + "`n" + `console.log("Farm Chain ID:", parseInt(data.result, 16));`}</code></pre>
      <h2 id="security">6. Connection and Security Considerations</h2>
      <ul><li>Use the official RPC endpoint and verify the Chain ID.</li><li>Never send private keys or recovery phrases to an RPC endpoint.</li><li>Do not sign transactions unless you understand and approve their contents.</li><li>Applications should handle network errors, timeouts and unavailable RPC responses.</li><li>Check the RPC provider terms and any applicable request limits.</li></ul>
      <h2 id="troubleshooting">7. Troubleshooting</h2>
      <table><thead><tr><th>Problem</th><th>Suggested check</th></tr></thead><tbody><tr><td>Connection failed</td><td>Check the RPC URL and network availability.</td></tr><tr><td>Wrong network</td><td>Confirm Chain ID 165.</td></tr><tr><td>Invalid JSON-RPC response</td><td>Check the request method, JSON body and HTTP response.</td></tr><tr><td>Request timeout</td><td>Retry after checking connectivity and RPC service availability.</td></tr></tbody></table>
      <h2 id="related-guides">8. Related Documentation</h2>
      <ul><li><a href="/quickstart">Quickstart</a></li><li><a href="/network/overview">Network Overview</a></li><li><a href="/network/parameters">Mainnet Parameters</a></li><li><a href="/network/rpc">RPC Endpoints</a></li><li><a href="/api">JSON-RPC API Reference</a></li></ul>
    </>
  ) : path === "/network/overview" ? (
    <>
      <p>Farm Chain is an EVM-compatible enterprise blockchain designed to support agriculture, supply chain, tokenization and Web3 applications.</p>
      <div className="info-box"><strong>Farm Chain Mainnet</strong><p>Live mainnet | Chain ID: 165 | Native token: FMC | Consensus: IBFT</p></div>
      <h2 id="network-foundation">1. Network Foundation</h2>
      <p>Farm Chain is built on Polygon Edge, providing an Ethereum-compatible blockchain foundation. The network supports compatible smart contracts and Ethereum-oriented development interfaces.</p>
      <h2 id="network-consensus">2. Consensus and Block Production</h2>
      <p>Farm Chain uses Istanbul Byzantine Fault Tolerance (IBFT) consensus. Its configured block time is 10 seconds. Validator participation and block production operate according to the network consensus configuration.</p>
      <h2 id="network-token">3. Native Token</h2>
      <p>FMC is the native token of Farm Chain. The configured token precision is 18 decimal places. The native token is used within the network for applicable transaction fees.</p>
      <h2 id="network-access">4. Network Access</h2>
      <p>Applications and wallets can connect through the official JSON-RPC endpoint. Blockchain activity can be inspected using FMCScan.</p>
      <ul><li>RPC: https://rpc.fmcscan.com</li><li>Explorer: https://fmcscan.com</li><li>Chain ID: 165</li></ul>
      <h2 id="network-applications">5. Applications and Ecosystem</h2>
      <p>Farm Chain provides infrastructure for compatible decentralised applications, enterprise solutions and blockchain-based services. FarmSwap is under development, and Farm Wallet is a wallet application project.</p>
      <h2 id="network-resources">6. Related Documentation</h2>
      <ul><li><a href="/network/parameters">Mainnet Parameters</a></li><li><a href="/network/rpc">RPC Endpoints</a></li><li><a href="/architecture">Architecture Overview</a></li><li><a href="/validators">Validator Overview</a></li></ul>
    </>
  ) : path === "/network/parameters" ? (
    <>
      <p>This page provides the confirmed technical configuration of Farm Chain Mainnet.</p>
      <div className="info-box"><strong>Network status: Live</strong><p>Use the official network identifiers below when configuring compatible wallets and applications.</p></div>
      <h2 id="mainnet-configuration">1. Mainnet Configuration</h2>
      <table><thead><tr><th>Parameter</th><th>Official value</th></tr></thead><tbody><tr><td>Network name</td><td>Farm Chain</td></tr><tr><td>Network description</td><td>Enterprise Blockchain for Agriculture</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Native token</td><td>FMC</td></tr><tr><td>Token decimals</td><td>18</td></tr><tr><td>Consensus</td><td>IBFT</td></tr><tr><td>Block time</td><td>10 seconds</td></tr><tr><td>Technology foundation</td><td>Polygon Edge</td></tr><tr><td>Virtual machine compatibility</td><td>EVM-compatible</td></tr><tr><td>Mainnet status</td><td>Live</td></tr></tbody></table>
      <h2 id="network-endpoints">2. Official Network Endpoints</h2>
      <table><thead><tr><th>Service</th><th>Endpoint</th></tr></thead><tbody><tr><td>JSON-RPC</td><td>https://rpc.fmcscan.com</td></tr><tr><td>Block explorer</td><td>https://fmcscan.com</td></tr><tr><td>Main website</td><td>https://farmchain.org</td></tr><tr><td>Documentation</td><td>https://docs.farmchain.org</td></tr></tbody></table>
      <h2 id="parameter-usage">3. Using These Parameters</h2>
      <p>Use Chain ID 165 and the official RPC endpoint when configuring an EVM-compatible wallet or application. Configure FMC as the native currency symbol.</p>
      <div className="warning-box"><strong>Configuration notice</strong><p>Only the values listed on this page are confirmed network parameters. Unpublished settings such as validator counts, transaction throughput and hardware requirements should not be assumed.</p></div>
      <h2 id="parameter-links">4. Related Documentation</h2>
      <ul><li><a href="/quickstart">Quickstart</a></li><li><a href="/network/connect">Connect to Farm Chain</a></li><li><a href="/network/rpc">RPC Endpoints</a></li></ul>
    </>
  ) : path === "/network/rpc" ? (
    <>
      <p>Farm Chain provides an Ethereum-compatible JSON-RPC interface for wallets, decentralised applications and developer tools.</p>
      <div className="info-box"><strong>Official Mainnet RPC</strong><p>https://rpc.fmcscan.com</p><p>Chain ID: 165</p></div>
      <h2 id="rpc-endpoint">1. Mainnet RPC Endpoint</h2>
      <pre><code>https://rpc.fmcscan.com</code></pre>
      <h2 id="rpc-transport">2. Request Transport</h2>
      <p>JSON-RPC requests are sent to the endpoint using HTTP POST with a JSON request body. Applications should handle network errors and unsuccessful responses.</p>
      <h2 id="rpc-methods">3. Common Ethereum JSON-RPC Methods</h2>
      <table><thead><tr><th>Method</th><th>Purpose</th></tr></thead><tbody><tr><td>eth_chainId</td><td>Returns the connected chain ID.</td></tr><tr><td>eth_blockNumber</td><td>Returns the latest block number.</td></tr><tr><td>eth_getBalance</td><td>Reads an account balance.</td></tr><tr><td>eth_getTransactionCount</td><td>Returns an account transaction count.</td></tr><tr><td>eth_getBlockByNumber</td><td>Retrieves a block by number.</td></tr><tr><td>eth_getTransactionReceipt</td><td>Retrieves a transaction receipt.</td></tr><tr><td>eth_call</td><td>Executes a read-only contract call.</td></tr><tr><td>eth_estimateGas</td><td>Estimates gas for a transaction.</td></tr></tbody></table>
      <h2 id="rpc-chain-id">4. Verify the Chain ID</h2>
      <p>Call <code>eth_chainId</code> and verify that the returned hexadecimal value is <code>0xa5</code>, equivalent to decimal Chain ID 165.</p>
      <h2 id="rpc-integration">5. Application Integration</h2>
      <p>Compatible Ethereum libraries and development tools can be configured with the Farm Chain RPC URL and Chain ID. Consult the relevant library documentation for its connection configuration.</p>
      <h2 id="rpc-reliability">6. Reliability and Usage</h2>
      <ul><li>Handle connection failures and request timeouts.</li><li>Validate JSON-RPC responses before using returned data.</li><li>Avoid assuming unlimited request capacity or availability.</li><li>Never send private keys or recovery phrases to an RPC endpoint.</li></ul>
      <h2 id="rpc-related">7. Related Documentation</h2>
      <ul><li><a href="/network/connect">Connect to Farm Chain</a></li><li><a href="/api">JSON-RPC Overview</a></li><li><a href="/api/ethereum">Ethereum RPC Methods</a></li><li><a href="/developers">Developer Overview</a></li></ul>
    </>
  ) : path === "/network/chain-information" ? (
    <>
      <p>This page identifies Farm Chain Mainnet and provides the network information required by wallets, applications and blockchain integrations.</p>
      <h2 id="chain-identity">1. Network Identity</h2>
      <table><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td>Network name</td><td>Farm Chain</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Native currency</td><td>FMC</td></tr><tr><td>Currency decimals</td><td>18</td></tr><tr><td>Consensus</td><td>IBFT</td></tr><tr><td>Block time</td><td>10 seconds</td></tr><tr><td>Blockchain foundation</td><td>Polygon Edge</td></tr><tr><td>Compatibility</td><td>EVM</td></tr><tr><td>Network status</td><td>Live Mainnet</td></tr></tbody></table>
      <h2 id="chain-id">2. Chain ID</h2>
      <p>The Farm Chain Mainnet Chain ID is <strong>165</strong>. Its hexadecimal representation is <code>0xa5</code>. Wallets and applications should use the correct Chain ID to identify the intended network.</p>
      <h2 id="native-currency">3. Native Currency</h2>
      <p>FMC is the native currency of Farm Chain. Its configured precision is 18 decimal places. Applications should identify FMC as the network native currency.</p>
      <h2 id="consensus-details">4. Consensus and Block Time</h2>
      <p>Farm Chain uses IBFT consensus and has a configured block time of 10 seconds.</p>
      <h2 id="chain-endpoints">5. Network Services</h2>
      <ul><li>RPC endpoint: <a href="https://rpc.fmcscan.com" target="_blank" rel="noreferrer">https://rpc.fmcscan.com</a></li><li>Block explorer: <a href="https://fmcscan.com" target="_blank" rel="noreferrer">https://fmcscan.com</a></li><li>Main website: <a href="https://farmchain.org" target="_blank" rel="noreferrer">https://farmchain.org</a></li></ul>
      <h2 id="chain-verification">6. Verify Network Information</h2>
      <p>When connecting a wallet or application, verify the network name, Chain ID and RPC endpoint. You can use FMCScan to inspect blockchain activity.</p>
      <h2 id="chain-resources">7. Related Documentation</h2>
      <ul><li><a href="/network/overview">Network Overview</a></li><li><a href="/network/parameters">Mainnet Parameters</a></li><li><a href="/network/rpc">RPC Endpoints</a></li><li><a href="/network/connect">Connect to Farm Chain</a></li></ul>
    </>
  ) : path === "/architecture" ? (
    <>
      <p>Farm Chain is an EVM-compatible enterprise blockchain built on Polygon Edge. Its architecture combines blockchain execution, consensus, network communication and application interfaces.</p>
      <div className="info-box"><strong>Farm Chain Architecture</strong><p>Technology foundation: Polygon Edge | Execution compatibility: EVM | Consensus: IBFT</p></div>
      <h2 id="architecture-foundation">1. Technology Foundation</h2>
      <p>Farm Chain uses Polygon Edge as its blockchain technology foundation. This framework provides components for operating an Ethereum-compatible blockchain network.</p>
      <h2 id="architecture-execution">2. Execution Layer</h2>
      <p>The network is EVM-compatible. This allows compatible smart contracts to execute in an Ethereum-oriented environment and enables developers to use supported EVM development tools.</p>
      <h2 id="architecture-consensus">3. Consensus Layer</h2>
      <p>Farm Chain uses Istanbul Byzantine Fault Tolerance (IBFT) consensus. Participating validators coordinate the network consensus process and block production according to the configured protocol.</p>
      <h2 id="architecture-network">4. Network Interface</h2>
      <p>Applications communicate with Farm Chain through its Ethereum-compatible JSON-RPC interface.</p>
      <pre><code>https://rpc.fmcscan.com</code></pre>
      <h2 id="architecture-observability">5. Blockchain Data and Exploration</h2>
      <p>FMCScan provides an explorer interface for inspecting available blockchain data, transactions and network activity.</p>
      <h2 id="architecture-ecosystem">6. Application Ecosystem</h2>
      <p>Farm Chain provides the blockchain foundation for compatible wallets, smart contracts and decentralised applications. FarmSwap and Farm Wallet are projects in its ecosystem.</p>
      <h2 id="architecture-resources">7. Related Documentation</h2>
      <ul><li><a href="/architecture/evm">EVM Compatibility</a></li><li><a href="/architecture/polygon-edge">Polygon Edge</a></li><li><a href="/architecture/consensus">IBFT Consensus</a></li><li><a href="/network/overview">Network Overview</a></li></ul>
    </>
  ) : path === "/architecture/evm" ? (
    <>
      <p>Farm Chain is compatible with the Ethereum Virtual Machine (EVM), allowing compatible smart contracts and Ethereum-oriented development tools to be used with the network.</p>
      <h2 id="evm-overview">1. What Is EVM Compatibility?</h2>
      <p>The Ethereum Virtual Machine is the execution environment used by Ethereum smart contracts. EVM-compatible networks support the execution of compatible contract bytecode and related transaction operations.</p>
      <h2 id="evm-contracts">2. Smart Contract Compatibility</h2>
      <p>Developers can develop compatible smart contracts using Solidity and compile them for EVM deployment. Contract compatibility should be assessed against the compiler version, language features and dependencies used by each project.</p>
      <h2 id="evm-tools">3. Developer Tooling</h2>
      <p>Ethereum-oriented development tools can be configured to connect to Farm Chain using its RPC endpoint and Chain ID. Tool compatibility depends on the features supported by the individual tool and network endpoint.</p>
      <h2 id="evm-network">4. Farm Chain Network Configuration</h2>
      <table><thead><tr><th>Setting</th><th>Value</th></tr></thead><tbody><tr><td>Network</td><td>Farm Chain</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>RPC endpoint</td><td>https://rpc.fmcscan.com</td></tr><tr><td>Native currency</td><td>FMC</td></tr><tr><td>Explorer</td><td>https://fmcscan.com</td></tr></tbody></table>
      <h2 id="evm-integration">5. Application Integration</h2>
      <p>Applications can use compatible Ethereum libraries and JSON-RPC clients to read blockchain data, submit transactions and interact with deployed smart contracts.</p>
      <h2 id="evm-security">6. Development Considerations</h2>
      <ul><li>Verify the target network and Chain ID before deployment.</li><li>Test contracts before deploying them to Mainnet.</li><li>Review compiler versions and external contract dependencies.</li><li>Protect deployment keys and wallet recovery phrases.</li><li>Do not assume every Ethereum-specific service is automatically available.</li></ul>
      <h2 id="evm-resources">7. Related Documentation</h2>
      <ul><li><a href="/developers/contracts">Smart Contracts</a></li><li><a href="/developers/hardhat">Hardhat</a></li><li><a href="/developers/remix">Remix</a></li><li><a href="/api">JSON-RPC Overview</a></li></ul>
    </>
  ) : path === "/architecture/polygon-edge" ? (
    <>
      <p>Farm Chain is built on Polygon Edge, a framework for developing and operating Ethereum-compatible blockchain networks.</p>
      <h2 id="polygon-edge-overview">1. About Polygon Edge</h2>
      <p>Polygon Edge is a modular blockchain framework designed to support the creation of EVM-compatible blockchain networks. It provides blockchain infrastructure components that can be configured for different network requirements.</p>
      <h2 id="polygon-edge-farmchain">2. Polygon Edge in Farm Chain</h2>
      <p>Farm Chain uses Polygon Edge as its underlying technology foundation. Farm Chain Mainnet operates with EVM compatibility and IBFT consensus.</p>
      <div className="info-box"><strong>Farm Chain Implementation</strong><p>Framework: Polygon Edge | Consensus: IBFT | Chain ID: 165 | Block time: 10 seconds</p></div>
      <h2 id="polygon-edge-components">3. Framework Components</h2>
      <p>Polygon Edge provides infrastructure for blockchain node operation, network communication, transaction processing, EVM execution and consensus integration. The precise component configuration depends on the individual network deployment.</p>
      <h2 id="polygon-edge-evm">4. EVM Execution</h2>
      <p>The EVM-compatible execution environment enables compatible smart contracts and Ethereum-oriented application interactions.</p>
      <h2 id="polygon-edge-consensus">5. Consensus Integration</h2>
      <p>Farm Chain uses IBFT consensus. Consensus configuration, validator membership and operational settings are network-specific and should be taken from the verified Farm Chain deployment configuration.</p>
      <h2 id="polygon-edge-development">6. Development and Operations</h2>
      <p>Developers and infrastructure operators should use the Farm Chain network documentation and verified deployment configuration when building integrations or operating compatible infrastructure.</p>
      <h2 id="polygon-edge-resources">7. Related Documentation</h2>
      <ul><li><a href="/architecture">Architecture Overview</a></li><li><a href="/architecture/evm">EVM Compatibility</a></li><li><a href="/architecture/consensus">IBFT Consensus</a></li><li><a href="/nodes/requirements">Node Requirements</a></li></ul>
    </>
  ) : path === "/architecture/consensus" ? (
    <>
      <p>Farm Chain uses Istanbul Byzantine Fault Tolerance (IBFT) as its consensus mechanism. IBFT is a Byzantine fault-tolerant protocol designed to allow participating validators to agree on blocks and their ordering.</p>
      <div className="info-box"><strong>Farm Chain Consensus</strong><p>Consensus protocol: IBFT | Configured block time: 10 seconds</p></div>
      <h2 id="ibft-overview">1. What Is IBFT?</h2>
      <p>IBFT is a Byzantine fault-tolerant consensus approach used in permissioned and enterprise-oriented blockchain networks. Participating validator nodes coordinate to reach agreement on proposed blocks.</p>
      <h2 id="ibft-validators">2. Validator Participation</h2>
      <p>Validators participate in the consensus process by communicating with other participating nodes and following the protocol rules. The validator membership and operational configuration are specific to each network deployment.</p>
      <h2 id="ibft-blocks">3. Block Production</h2>
      <p>Block production follows the consensus protocol. Farm Chain has a configured block time of 10 seconds. Actual block observations can be inspected using the FMCScan explorer.</p>
      <h2 id="ibft-finality">4. Block Finality</h2>
      <p>IBFT is designed to provide agreement on committed blocks under its protocol assumptions. Its safety and liveness properties depend on the participating validator set, network communication and correct protocol operation.</p>
      <h2 id="ibft-fault-tolerance">5. Byzantine Fault Tolerance</h2>
      <p>Byzantine fault tolerance addresses the possibility that some participating nodes may behave incorrectly or fail to follow the protocol. The fault tolerance of a deployment depends on its validator configuration and protocol assumptions.</p>
      <h2 id="ibft-operations">6. Operational Considerations</h2>
      <ul><li>Maintain reliable connectivity between participating validator nodes.</li><li>Protect validator infrastructure and signing credentials.</li><li>Monitor node health and consensus participation.</li><li>Use the verified network configuration when performing validator operations.</li><li>Follow approved procedures for maintenance and configuration changes.</li></ul>
      <h2 id="ibft-resources">7. Related Documentation</h2>
      <ul><li><a href="/validators">Validator Overview</a></li><li><a href="/validators/operations">Validator Operations</a></li><li><a href="/nodes/maintenance">Node Maintenance</a></li><li><a href="/network/parameters">Mainnet Parameters</a></li></ul>
    </>
  ) : path === "/nodes/requirements" ? (
    <>
      <p>This guide describes the infrastructure and operational considerations for running a Farm Chain node. Farm Chain is built on Polygon Edge and uses IBFT consensus.</p>
      <div className="info-box"><strong>Farm Chain Mainnet</strong><p>Chain ID: 165 | Consensus: IBFT | Block time: 10 seconds</p></div>
      <h2 id="node-role">1. Understand the Node Role</h2>
      <p>Before preparing infrastructure, identify the intended node role. A node may serve blockchain data to applications, support network connectivity or participate in consensus when explicitly configured and authorised as a validator.</p>
      <h2 id="node-hardware">2. Hardware Requirements</h2>
      <p>Node hardware should be selected according to the intended workload, blockchain data retention requirements, network activity and operational targets.</p>
      <ul><li>CPU: A reliable multi-core processor appropriate for the expected workload.</li><li>Memory: Sufficient RAM for the selected node configuration and operating system.</li><li>Storage: Reliable storage with adequate capacity for blockchain data and growth.</li><li>Network: Stable connectivity with suitable bandwidth and low packet loss.</li><li>Availability: Reliable power, cooling and infrastructure monitoring.</li></ul>
      <div className="warning-box"><strong>Hardware specification notice</strong><p>Farm Chain-specific minimum CPU, RAM, storage and bandwidth figures have not been established in this documentation. Do not treat generic recommendations as official Mainnet requirements.</p></div>
      <h2 id="node-software">3. Software Requirements</h2>
      <p>Farm Chain uses Polygon Edge technology. Operators should use the software release and dependencies approved for the intended Farm Chain deployment. Confirm compatibility before installing or upgrading node software.</p>
      <h2 id="node-network">4. Network and Connectivity</h2>
      <p>Nodes require reliable network connectivity to communicate with the relevant blockchain peers and services. Firewall rules, peer connectivity and service exposure should follow the approved deployment configuration.</p>
      <h2 id="node-security">5. Security Prerequisites</h2>
      <ul><li>Use a supported and securely maintained operating system.</li><li>Apply security updates and restrict administrative access.</li><li>Protect node configuration files and credentials.</li><li>Expose only the network services required by the node role.</li><li>Maintain secure backups and operational access controls.</li></ul>
      <h2 id="node-preparation">6. Before Installation</h2>
      <p>Obtain the verified Farm Chain deployment configuration, approved software version, network connectivity details and any role-specific operating instructions before starting installation.</p>
      <h2 id="node-requirements-links">7. Related Documentation</h2>
      <ul><li><a href="/nodes/installation">Node Installation</a></li><li><a href="/nodes/configuration">Node Configuration</a></li><li><a href="/validators">Validator Overview</a></li><li><a href="/network/parameters">Mainnet Parameters</a></li></ul>
    </>
  ) : path === "/nodes/installation" ? (
    <>
      <p>This guide outlines the installation workflow for a Farm Chain node using its Polygon Edge technology foundation.</p>
      <div className="info-box"><strong>Important</strong><p>Use the approved Farm Chain software release and deployment configuration. The steps below describe the installation workflow and are not a substitute for the network-specific genesis file or deployment instructions.</p></div>
      <h2 id="installation-preparation">1. Prepare the Environment</h2>
      <ol><li>Provision a server that meets the requirements for the intended node role.</li><li>Install and update a supported operating system.</li><li>Configure secure administrative access.</li><li>Prepare the required storage and network connectivity.</li><li>Obtain the approved Farm Chain Polygon Edge release and configuration files.</li></ol>
      <h2 id="installation-software">2. Obtain Node Software</h2>
      <p>Obtain Polygon Edge software from the approved source and verify its release version and integrity. Use the version approved for the Farm Chain network rather than assuming that the newest available release is compatible.</p>
      <h2 id="installation-configuration">3. Obtain Network Configuration</h2>
      <p>Use the official Farm Chain deployment configuration supplied by the network operator. This may include genesis data, chain parameters, peer information and role-specific settings. Do not construct a replacement Mainnet genesis configuration from example values.</p>
      <h2 id="installation-genesis">4. Initialise the Node</h2>
      <p>Follow the initialisation procedure for the approved Polygon Edge release and the Farm Chain deployment. Confirm that the genesis configuration and network identity match the intended environment before starting the node.</p>
      <h2 id="installation-start">5. Start the Node</h2>
      <p>Start the node using the approved service configuration and operating instructions. Configure the service to restart appropriately after planned maintenance or system recovery.</p>
      <h2 id="installation-verify">6. Verify Connectivity</h2>
      <p>Check the node process, application logs and network connectivity. Where access is available, compare the node network identity with Farm Chain Mainnet.</p>
      <table><thead><tr><th>Network property</th><th>Expected value</th></tr></thead><tbody><tr><td>Network</td><td>Farm Chain</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Consensus</td><td>IBFT</td></tr><tr><td>Block time</td><td>10 seconds</td></tr></tbody></table>
      <h2 id="installation-production">7. Production Readiness</h2>
      <ul><li>Verify the approved software version and configuration.</li><li>Confirm peer connectivity and expected network identity.</li><li>Review firewall and service exposure.</li><li>Configure monitoring, backups and log retention.</li><li>Obtain operational approval before enabling validator duties.</li></ul>
      <h2 id="installation-links">8. Related Documentation</h2>
      <ul><li><a href="/nodes/requirements">Node Requirements</a></li><li><a href="/nodes/configuration">Node Configuration</a></li><li><a href="/nodes/maintenance">Node Maintenance</a></li></ul>
    </>
  ) : path === "/nodes/configuration" ? (
    <>
      <p>Node configuration determines how a Farm Chain node identifies the network, communicates with peers and exposes services.</p>
      <h2 id="configuration-network">1. Network Identity</h2>
      <table><thead><tr><th>Parameter</th><th>Farm Chain value</th></tr></thead><tbody><tr><td>Network name</td><td>Farm Chain</td></tr><tr><td>Chain ID</td><td>165</td></tr><tr><td>Technology foundation</td><td>Polygon Edge</td></tr><tr><td>Consensus</td><td>IBFT</td></tr><tr><td>Block time</td><td>10 seconds</td></tr><tr><td>Native token</td><td>FMC</td></tr></tbody></table>
      <h2 id="configuration-genesis">2. Genesis Configuration</h2>
      <p>The genesis configuration defines important network properties and initial blockchain state. Operators must obtain the authentic Farm Chain Mainnet genesis configuration from the authorised network source. Do not generate or modify Mainnet genesis data using example configurations.</p>
      <h2 id="configuration-peers">3. Peer Connectivity</h2>
      <p>Peer configuration controls how nodes discover and communicate with other network participants. Use only verified Farm Chain peer addresses and approved connectivity settings. No bootnode addresses are published in this guide.</p>
      <h2 id="configuration-rpc">4. RPC Services</h2>
      <p>Farm Chain applications can connect through the published Mainnet JSON-RPC endpoint:</p>
      <pre><code>https://rpc.fmcscan.com</code></pre>
      <p>When operating a separate node, configure its RPC service according to the approved Polygon Edge release and security policy. Do not expose administrative or unrestricted RPC interfaces publicly without an explicit security review.</p>
      <h2 id="configuration-firewall">5. Firewall and Access Control</h2>
      <ul><li>Allow only the network traffic required for the node role.</li><li>Restrict administrative access to authorised operators.</li><li>Apply access controls to RPC and other service interfaces.</li><li>Use secure remote administration practices.</li><li>Document approved ports and network rules.</li></ul>
      <h2 id="configuration-validator">6. Validator-Specific Configuration</h2>
      <p>Validator configuration may involve identity, signing credentials and consensus participation settings. These values are sensitive and deployment-specific. Obtain the approved instructions from the Farm Chain network administrator. Never publish private validator keys.</p>
      <h2 id="configuration-validation">7. Configuration Validation</h2>
      <p>Before starting or upgrading a node, verify its network identity, approved software version, genesis configuration, peer settings and service exposure. Test configuration changes in an appropriate non-production environment where possible.</p>
      <h2 id="configuration-links">8. Related Documentation</h2>
      <ul><li><a href="/nodes/installation">Node Installation</a></li><li><a href="/nodes/maintenance">Node Maintenance</a></li><li><a href="/validators">Validator Overview</a></li><li><a href="/network/rpc">RPC Endpoints</a></li></ul>
    </>
  ) : path === "/nodes/maintenance" ? (
    <>
      <p>Reliable node maintenance helps preserve service availability, protect blockchain data and support stable Farm Chain network operations.</p>
      <h2 id="maintenance-monitoring">1. Node Monitoring</h2>
      <p>Monitor the node process, system resources, storage capacity, network connectivity and application logs. Establish operational alerts appropriate to the node role.</p>
      <ul><li>Node process health and restart events.</li><li>CPU, memory and disk utilisation.</li><li>Storage capacity and disk health.</li><li>Network connectivity and peer communication.</li><li>Block height and synchronisation status, where applicable.</li><li>Errors and warnings in node logs.</li></ul>
      <h2 id="maintenance-backups">2. Backups and Recovery</h2>
      <p>Maintain backups of important configuration files and operational records. Follow the approved recovery procedure for blockchain data and node state. Protect backup storage with appropriate access controls and encryption.</p>
      <h2 id="maintenance-upgrades">3. Software Updates</h2>
      <p>Use only software releases approved for Farm Chain. Review release notes, compatibility and migration requirements before upgrading. Test upgrades in a suitable non-production environment and schedule production changes through an approved maintenance process.</p>
      <h2 id="maintenance-security">4. Security Operations</h2>
      <ul><li>Apply operating system and security updates.</li><li>Review administrative accounts and access permissions.</li><li>Protect signing credentials and sensitive configuration.</li><li>Review firewall rules and exposed services.</li><li>Investigate unexpected process or network activity.</li></ul>
      <h2 id="maintenance-troubleshooting">5. Troubleshooting</h2>
      <table><thead><tr><th>Symptom</th><th>Initial checks</th></tr></thead><tbody><tr><td>Node will not start</td><td>Review configuration, permissions and application logs.</td></tr><tr><td>Peer connectivity issue</td><td>Check network access, peer settings and firewall rules.</td></tr><tr><td>Node appears out of sync</td><td>Check connectivity, node logs and blockchain data status.</td></tr><tr><td>RPC request fails</td><td>Check endpoint availability, request format and service access.</td></tr><tr><td>Disk capacity warning</td><td>Review storage utilisation and approved data-retention procedures.</td></tr></tbody></table>
      <h2 id="maintenance-incidents">6. Incident Response</h2>
      <p>Document incidents, preserve relevant logs and follow the established escalation process. Avoid unapproved changes to consensus settings, validator identity or blockchain data during an incident.</p>
      <h2 id="maintenance-checklist">7. Operational Checklist</h2>
      <ul><li>Review node and system health regularly.</li><li>Verify backups and recovery procedures.</li><li>Review security updates and access permissions.</li><li>Check storage and network performance.</li><li>Document software and configuration changes.</li><li>Follow approved Farm Chain operational procedures.</li></ul>
      <h2 id="maintenance-links">8. Related Documentation</h2>
      <ul><li><a href="/nodes/requirements">Node Requirements</a></li><li><a href="/nodes/installation">Node Installation</a></li><li><a href="/nodes/configuration">Node Configuration</a></li><li><a href="/validators/operations">Validator Operations</a></li></ul>
    </>
  ) : path === "/validators" ? (
    <>
      <p>Validators are an important part of an IBFT-based blockchain network. They participate in the consensus process that enables the network to agree on the order and validity of transactions and blocks.</p>
      <div className="info-box"><strong>Farm Chain network identity</strong><p>Network: Farm Chain | Chain ID: 165 | Consensus: IBFT | Block time: 10 seconds | Native token: FMC.</p></div>
      <h2 id="validator-role">1. Validator Responsibilities</h2>
      <p>Validators operate network nodes that participate in the blockchain consensus process. Their responsibilities include maintaining network availability, participating in block validation, following protocol rules and protecting validator infrastructure.</p>
      <ul><li>Maintain reliable node operation and network connectivity.</li><li>Participate in consensus according to the configured IBFT protocol.</li><li>Validate proposed blocks and follow network protocol rules.</li><li>Protect validator signing credentials and infrastructure.</li><li>Monitor node health and respond to operational incidents.</li></ul>
      <h2 id="validator-consensus">2. Validator Participation in IBFT</h2>
      <p>IBFT is a Byzantine fault-tolerant consensus protocol. Validator nodes exchange consensus messages to agree on a block before it is committed to the blockchain. The protocol is designed to maintain agreement when a limited number of participating validators experience faults or behave incorrectly, within the protocol's configured fault-tolerance assumptions.</p>
      <p>In a typical IBFT process, a validator proposes a block, participating validators exchange proposal and voting messages, and the block is committed after the required consensus threshold is reached. Exact message formats, thresholds and validator-selection rules depend on the implementation and network configuration.</p>
      <div className="warning-box"><strong>Implementation note</strong><p>This section describes general IBFT principles. It does not specify Farm Chain's validator count, quorum threshold, validator-selection policy or implementation-specific configuration.</p></div>
      <h2 id="validator-availability">3. Availability and Network Reliability</h2>
      <p>Validator availability contributes to the network's ability to reach consensus. Operators should maintain stable infrastructure, reliable connectivity, adequate storage and appropriate system monitoring. Unplanned outages or network interruptions may affect consensus participation.</p>
      <h2 id="validator-security">4. Validator Security</h2>
      <ul><li>Restrict access to validator hosts and administrative accounts.</li><li>Protect private signing credentials from disclosure or unauthorised use.</li><li>Use secure administrative access and appropriate network controls.</li><li>Keep operating systems and approved node software maintained.</li><li>Monitor logs and investigate unexpected activity.</li><li>Maintain secure backups of permitted configuration and operational records.</li></ul>
      <h2 id="validator-governance">5. Validator Governance and Configuration</h2>
      <p>Validator membership and consensus configuration must follow the network's authorised procedures. Operators should not independently modify validator identities, consensus parameters or network configuration. Any approved changes should be coordinated and documented.</p>
      <h2 id="validator-performance">6. Operational Performance</h2>
      <p>Operators should monitor node availability, peer connectivity, block progress, resource utilisation, disk capacity and application logs. Performance expectations and alert thresholds should be based on approved Farm Chain operational guidance rather than assumed values.</p>
      <h2 id="validator-links">7. Related Documentation</h2>
      <ul><li><a href="/architecture/consensus">IBFT Consensus</a></li><li><a href="/architecture/polygon-edge">Polygon Edge</a></li><li><a href="/nodes/requirements">Node Requirements</a></li><li><a href="/nodes/configuration">Node Configuration</a></li><li><a href="/validators/operations">Validator Operations</a></li></ul>
    </>
  ) : path === "/validators/operations" ? (
    <>
      <p>This guide describes operational principles for running and maintaining a validator node. Validator operators should follow the approved Farm Chain procedures and use only verified network configuration.</p>
      <div className="info-box"><strong>Network reference</strong><p>Farm Chain | Chain ID: 165 | Consensus: IBFT | Block time: 10 seconds | RPC: https://rpc.fmcscan.com</p></div>
      <h2 id="operations-prerequisites">1. Before Operating a Validator</h2>
      <p>Before validator onboarding, confirm that the operator has authorisation to participate and has access to the approved software, network configuration and operational procedures.</p>
      <ul><li>Confirm validator participation authorisation.</li><li>Prepare infrastructure that meets approved requirements.</li><li>Obtain the verified Farm Chain network configuration.</li><li>Establish secure administrative access.</li><li>Prepare monitoring, backup and incident-response procedures.</li></ul>
      <h2 id="operations-onboarding">2. Validator Onboarding</h2>
      <p>Validator onboarding must use the network's authorised process. The operator should verify the approved validator identity, software release, network configuration and any required coordination before starting consensus participation.</p>
      <div className="warning-box"><strong>Important</strong><p>Do not generate or substitute validator identities, modify the Mainnet genesis configuration, or use guessed bootnodes, ports, keys or command-line parameters. Obtain these details through the authorised Farm Chain process.</p></div>
      <h2 id="operations-keys">3. Signing-Key Security</h2>
      <ul><li>Keep validator signing credentials confidential and access-controlled.</li><li>Never publish private keys, seed phrases or sensitive credential files.</li><li>Limit access to authorised personnel and systems.</li><li>Use approved secure storage and backup procedures.</li><li>Follow the authorised response process if credentials may have been exposed.</li></ul>
      <h2 id="operations-monitoring">4. Monitoring and Health Checks</h2>
      <p>Monitor the validator host and node continuously or at intervals appropriate to the operational environment.</p>
      <table><thead><tr><th>Monitoring area</th><th>What to check</th></tr></thead><tbody><tr><td>Node availability</td><td>Process status, uptime and unexpected restarts.</td></tr><tr><td>Consensus participation</td><td>Consensus-related logs and evidence of normal participation.</td></tr><tr><td>Block progress</td><td>Whether the blockchain continues to advance.</td></tr><tr><td>Peer connectivity</td><td>Network connectivity and peer status.</td></tr><tr><td>System resources</td><td>CPU, memory, disk capacity and system load.</td></tr><tr><td>Security</td><td>Access activity, system updates and unexpected changes.</td></tr></tbody></table>
      <h2 id="operations-maintenance">5. Routine Maintenance</h2>
      <ul><li>Review node logs and system health.</li><li>Check available storage and infrastructure capacity.</li><li>Apply approved security and software updates.</li><li>Verify backup integrity and recovery readiness.</li><li>Review administrative access and permissions.</li><li>Document maintenance activities and configuration changes.</li></ul>
      <h2 id="operations-upgrades">6. Software Upgrades</h2>
      <p>Use only Farm Chain-approved software releases. Review compatibility, release notes and migration requirements before an upgrade. Test the upgrade in a suitable non-production environment where possible, coordinate production changes and maintain an approved rollback or recovery plan.</p>
      <h2 id="operations-incidents">7. Incident Response</h2>
      <table><thead><tr><th>Incident</th><th>Recommended initial response</th></tr></thead><tbody><tr><td>Validator node unavailable</td><td>Check host health, process status and application logs.</td></tr><tr><td>Consensus participation interrupted</td><td>Review node logs, peer connectivity and approved configuration.</td></tr><tr><td>Peer connectivity failure</td><td>Check network access, firewall rules and peer configuration.</td></tr><tr><td>Unexpected node behaviour</td><td>Preserve logs, investigate changes and escalate through the authorised process.</td></tr><tr><td>Signing credential exposure</td><td>Restrict access and immediately follow the authorised credential incident procedure.</td></tr></tbody></table>
      <p>Do not attempt unapproved changes to validator identity, consensus configuration or blockchain data during an incident.</p>
      <h2 id="operations-recovery">8. Recovery and Continuity</h2>
      <p>Recovery should follow the approved Farm Chain procedure. Preserve relevant logs, verify the integrity of configuration and blockchain data, and coordinate any validator re-entry with the authorised network process. Do not restore or reuse signing credentials without confirming that the procedure permits it.</p>
      <h2 id="operations-checklist">9. Validator Operations Checklist</h2>
      <ul><li>Confirm node availability and consensus health.</li><li>Review peer connectivity and block progress.</li><li>Check infrastructure resources and disk capacity.</li><li>Protect signing credentials and administrative access.</li><li>Verify backups and recovery readiness.</li><li>Apply only approved software updates.</li><li>Document incidents, maintenance and authorised changes.</li></ul>
      <h2 id="operations-links">10. Related Documentation</h2>
      <ul><li><a href="/validators">Validator Overview</a></li><li><a href="/architecture/consensus">IBFT Consensus</a></li><li><a href="/nodes/requirements">Node Requirements</a></li><li><a href="/nodes/installation">Node Installation</a></li><li><a href="/nodes/configuration">Node Configuration</a></li><li><a href="/nodes/maintenance">Node Maintenance</a></li></ul>
    </>
  ) : path === "/developers" ? (
    <>
      <p>Farm Chain is an EVM-compatible blockchain built on Polygon Edge. Developers familiar with Ethereum development tools and workflows can use compatible tools, libraries and smart contract languages to build applications on Farm Chain.</p>
      <div className="info-box"><strong>Farm Chain developer network details</strong><p>Network: Farm Chain<br/>Chain ID: 165<br/>Native currency: FMC<br/>Decimals: 18<br/>Consensus: IBFT<br/>RPC endpoint: https://rpc.fmcscan.com<br/>Block explorer: https://fmcscan.com</p></div>
      <h2 id="developer-capabilities">1. Development Capabilities</h2>
      <ul><li>Develop and deploy Solidity smart contracts.</li><li>Interact with contracts using EVM-compatible libraries.</li><li>Connect wallets and decentralised applications to the network.</li><li>Use compatible development environments such as Hardhat and Remix.</li><li>Inspect transactions and contract activity through the block explorer.</li></ul>
      <h2 id="developer-workflow">2. Typical Development Workflow</h2>
      <ol><li>Prepare a Solidity smart contract and development project.</li><li>Compile the contract using a compatible Solidity compiler.</li><li>Configure the development tool with Farm Chain network details.</li><li>Connect a wallet funded with FMC for transaction fees.</li><li>Deploy the contract to the intended network.</li><li>Verify the deployment transaction and contract address using the block explorer.</li><li>Test contract interactions and application integration.</li></ol>
      <h2 id="developer-network">3. Connecting to Farm Chain</h2>
      <p>Configure your development environment with the official RPC endpoint and Chain ID. The RPC endpoint provides JSON-RPC access to the network. Wallets and development tools may require the network name, native currency and explorer URL as additional configuration.</p>
      <pre><code>{`Network Name: Farm Chain\\nRPC URL: https://rpc.fmcscan.com\\nChain ID: 165\\nCurrency Symbol: FMC\\nDecimals: 18\\nBlock Explorer: https://fmcscan.com`}</code></pre>
      <h2 id="developer-tools">4. Supported Development Tools</h2>
      <ul><li><a href="/developers/contracts">Smart Contracts</a> — contract development and deployment guidance.</li><li><a href="/developers/hardhat">Hardhat</a> — development, compilation and deployment workflows.</li><li><a href="/developers/remix">Remix</a> — browser-based Solidity development.</li><li><a href="/api">JSON-RPC API</a> — blockchain interaction through RPC methods.</li></ul>
      <h2 id="developer-security">5. Development Security</h2>
      <ul><li>Never expose private keys, seed phrases or wallet recovery information.</li><li>Keep development credentials outside source control.</li><li>Review contract permissions and access-control logic.</li><li>Test contracts thoroughly before mainnet deployment.</li><li>Use audited dependencies and review compiler warnings.</li><li>Verify the target network and Chain ID before signing deployment transactions.</li></ul>
      <h2 id="developer-resources">6. Developer Resources</h2>
      <p>Use the official Farm Chain RPC endpoint and block explorer when interacting with the network. Consult the related documentation pages for contract development, tool configuration and JSON-RPC integration.</p>
    </>
  ) : path === "/developers/contracts" ? (
    <>
      <p>Farm Chain supports EVM-compatible smart contract development. Developers can write contracts in Solidity and use compatible Ethereum tooling to compile, deploy and interact with them.</p>
      <h2 id="contracts-solidity">1. Solidity Development</h2>
      <p>Solidity is a widely used programming language for writing smart contracts on EVM-compatible networks. A contract defines executable logic and state that can be accessed through blockchain transactions and read-only calls.</p>
      <h2 id="contracts-example">2. Example Smart Contract</h2>
      <p>The following simple contract stores a message and allows its owner to update it. It is an educational example, not an audited production contract.</p>
      <pre><code>{`// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.20;\\n\\ncontract FarmMessage {\\n    address public owner;\\n    string public message;\\n\\n    constructor(string memory initialMessage) {\\n        owner = msg.sender;\\n        message = initialMessage;\\n    }\\n\\n    function updateMessage(string calldata newMessage) external {\\n        require(msg.sender == owner, "Not the owner");\\n        message = newMessage;\\n    }\\n}`}</code></pre>
      <h2 id="contracts-compiler">3. Compiler Compatibility</h2>
      <p>Select a Solidity compiler version compatible with the contract source and dependencies. The pragma statement specifies the compiler versions accepted by the source file; it does not automatically install or select a compiler. Review compiler warnings and dependency compatibility before deployment.</p>
      <h2 id="contracts-deployment">4. Contract Deployment</h2>
      <ol><li>Review the contract source code and dependencies.</li><li>Compile using a compatible Solidity compiler.</li><li>Configure the deployment tool for Farm Chain, Chain ID 165.</li><li>Connect an authorised wallet holding sufficient FMC for transaction fees.</li><li>Review constructor parameters and deployment settings.</li><li>Submit the deployment transaction and wait for confirmation.</li><li>Record the deployed contract address and transaction hash.</li></ol>
      <h2 id="contracts-interaction">5. Contract Interaction</h2>
      <p>Applications can read public contract state through RPC calls and invoke state-changing functions by submitting signed transactions. Use an EVM-compatible library or development tool and confirm that the connected wallet is operating on the intended Farm Chain network.</p>
      <h2 id="contracts-testing">6. Testing and Security</h2>
      <ul><li>Test expected and unexpected input conditions.</li><li>Review access control and authorisation logic.</li><li>Consider reentrancy, arithmetic and external-call risks.</li><li>Test failure conditions and transaction behaviour.</li><li>Review compiler warnings and dependency versions.</li><li>Obtain appropriate independent security review for production contracts.</li></ul>
      <div className="warning-box"><strong>Production warning</strong><p>The example contract is for learning purposes only. Do not treat it as an audited or production-ready application.</p></div>
      <h2 id="contracts-links">7. Related Documentation</h2>
      <ul><li><a href="/developers/hardhat">Hardhat Integration</a></li><li><a href="/developers/remix">Remix Integration</a></li><li><a href="/api">JSON-RPC Overview</a></li><li><a href="/network/parameters">Mainnet Parameters</a></li></ul>
    </>
  ) : path === "/developers/hardhat" ? (
    <>
      <p>Hardhat is a development environment for compiling, testing and deploying EVM smart contracts. This guide uses the Hardhat 2.x configuration format. Configuration and commands may differ in Hardhat 3.x.</p>
      <h2 id="hardhat-prerequisites">1. Prerequisites</h2>
      <ul><li>Node.js and npm installed.</li><li>Basic JavaScript and Solidity knowledge.</li><li>A Farm Chain RPC endpoint.</li><li>A development wallet with FMC for transaction fees.</li></ul>
      <h2 id="hardhat-installation">2. Project Installation</h2>
      <p>Create a project directory, initialise npm and install Hardhat 2.x with the required development dependencies. Follow the setup instructions for the selected Hardhat 2.x release and compatible toolbox packages.</p>
      <pre><code>{`mkdir farmchain-contracts\\ncd farmchain-contracts\\nnpm init -y\\nnpm install --save-dev hardhat@^2.0.0`}</code></pre>
      <p>Initialise the project using the setup command supported by your installed Hardhat 2.x release. Install compatible plugins and the toolbox packages required by your project.</p>
      <h2 id="hardhat-config">3. Configure Farm Chain</h2>
      <p>For a Hardhat 2.x project, the following is an illustrative JavaScript network configuration. Store the deployment private key in an environment variable and never commit it to source control.</p>
      <pre><code>{`require("dotenv").config();\\nrequire("@nomicfoundation/hardhat-toolbox");\\n\\nmodule.exports = {\\n  solidity: "0.8.20",\\n  networks: {\\n    farmchain: {\\n      url: "https://rpc.fmcscan.com",\\n      chainId: 165,\\n      accounts: process.env.FMC_PRIVATE_KEY\\n        ? [process.env.FMC_PRIVATE_KEY]\\n        : []\\n    }\\n  }\\n};`}</code></pre>
      <p>Install dotenv and a toolbox release compatible with your Hardhat version if they are not already present. Configure FMC_PRIVATE_KEY in a local environment file that is excluded from Git, or inject it securely through your deployment environment.</p>
      <h2 id="hardhat-env">4. Environment Variables</h2>
      <p>Keep secrets outside the project source code. For local development, a .env file may contain the deployment key, but it must be excluded from version control and protected with appropriate file permissions.</p>
      <pre><code>{`FMC_PRIVATE_KEY=your_development_private_key`}</code></pre>
      <div className="warning-box"><strong>Protect your wallet</strong><p>Never use a wallet holding valuable assets as a casual development key. Never publish or share your private key, and do not commit environment files to a public repository.</p></div>
      <h2 id="hardhat-compile">5. Compile Contracts</h2>
      <p>Place Solidity source files in the project contracts directory and run the Hardhat compile task.</p>
      <pre><code>{`npx hardhat compile`}</code></pre>
      <h2 id="hardhat-deploy">6. Deploy to Farm Chain</h2>
      <p>After preparing a deployment script in the scripts directory, deploy using the configured network name.</p>
      <pre><code>{`npx hardhat run scripts/deploy.js --network farmchain`}</code></pre>
      <p>Confirm the transaction, check the deployed contract address and inspect the transaction using <a href="https://fmcscan.com">FMCScan</a>. Confirm that the deployment wallet is connected to Chain ID 165 before submitting a mainnet transaction.</p>
      <h2 id="hardhat-testing">7. Testing</h2>
      <p>Write automated tests for contract behaviour, access control, expected inputs and failure cases. Run tests in a local development environment before deploying to a live network.</p>
      <pre><code>{`npx hardhat test`}</code></pre>
      <h2 id="hardhat-links">8. Related Documentation</h2>
      <ul><li><a href="/developers/contracts">Smart Contract Development</a></li><li><a href="/developers/remix">Remix Integration</a></li><li><a href="/network/connect">Connect to Farm Chain</a></li></ul>
    </>
  ) : path === "/developers/remix" ? (
    <>
      <p>Remix IDE is a browser-based environment for writing, compiling, deploying and interacting with Solidity smart contracts. Developers can connect Remix to Farm Chain using a compatible wallet or an RPC-based environment supported by Remix.</p>
      <h2 id="remix-open">1. Open Remix IDE</h2>
      <p>Open the official <a href="https://remix.ethereum.org/">Remix IDE</a> in your browser. Create or open a Solidity project and add your contract source file.</p>
      <h2 id="remix-contract">2. Create a Contract</h2>
      <p>Write or import your Solidity contract. Confirm that the compiler version selected in Remix is compatible with the pragma statement and dependencies used by the source.</p>
      <h2 id="remix-compile">3. Compile the Contract</h2>
      <ol><li>Open the Solidity Compiler panel.</li><li>Select a compatible compiler version.</li><li>Compile the selected contract.</li><li>Review compiler warnings and errors before deployment.</li></ol>
      <h2 id="remix-connect">4. Connect to Farm Chain</h2>
      <p>To deploy through a browser wallet, add Farm Chain to the wallet using the following network details and connect the wallet to Remix.</p>
      <pre><code>{`Network Name: Farm Chain\\nRPC URL: https://rpc.fmcscan.com\\nChain ID: 165\\nCurrency Symbol: FMC\\nBlock Explorer: https://fmcscan.com`}</code></pre>
      <p>In Remix, open the Deploy & Run Transactions panel and select the injected provider option corresponding to your connected wallet. Approve the connection and confirm that the wallet displays Farm Chain with Chain ID 165.</p>
      <h2 id="remix-deploy">5. Deploy a Contract</h2>
      <ol><li>Select the compiled contract in Remix.</li><li>Choose the appropriate deployment environment.</li><li>Enter constructor arguments if required.</li><li>Review the selected account and transaction details.</li><li>Submit the deployment transaction through your wallet.</li><li>Wait for confirmation and record the contract address.</li></ol>
      <h2 id="remix-interact">6. Interact with a Contract</h2>
      <p>After deployment, use the contract interaction controls in Remix to call its available functions. Read-only calls do not submit state-changing transactions; transactions that modify contract state require wallet approval and FMC for network fees.</p>
      <h2 id="remix-verify">7. Verify Deployment</h2>
      <p>Use <a href="https://fmcscan.com">FMCScan</a> to inspect the deployment transaction and contract address. Contract source verification procedures depend on the explorer's currently supported features; do not assume that verification is automatically available.</p>
      <h2 id="remix-security">8. Security Recommendations</h2>
      <ul><li>Check the wallet network and Chain ID before deployment.</li><li>Protect private keys and wallet recovery information.</li><li>Review contract source and compiler settings.</li><li>Test contract functionality before mainnet deployment.</li><li>Review transaction details before approving them.</li></ul>
      <h2 id="remix-links">9. Related Documentation</h2>
      <ul><li><a href="/developers/contracts">Smart Contract Development</a></li><li><a href="/developers/hardhat">Hardhat Integration</a></li><li><a href="/network/connect">Connect to Farm Chain</a></li><li><a href="/api">JSON-RPC Overview</a></li></ul>
    </>
  ) : path === "/api" ? (
    <>
      <p>Farm Chain provides an EVM-compatible JSON-RPC interface for applications and development tools to communicate with the blockchain. Developers can use the network RPC endpoint to submit JSON-RPC requests, retrieve blockchain information and interact with smart contracts.</p>
      <div className="info-box"><strong>Farm Chain RPC details</strong><p>Network: Farm Chain<br/>RPC endpoint: https://rpc.fmcscan.com<br/>Chain ID: 165<br/>Native currency: FMC<br/>Decimals: 18<br/>Block explorer: https://fmcscan.com</p></div>
      <h2 id="api-jsonrpc">1. JSON-RPC 2.0</h2>
      <p>JSON-RPC is a lightweight remote procedure call protocol that uses JSON-formatted requests and responses. EVM-compatible blockchain clients commonly use JSON-RPC methods to retrieve blockchain data, inspect accounts, estimate transaction fees and submit transactions.</p>
      <h2 id="api-endpoint">2. RPC Endpoint</h2>
      <p>Use the following endpoint as the HTTP RPC address in your application or development tool.</p>
      <pre><code>{`https://rpc.fmcscan.com`}</code></pre>
      <p>Endpoint access, rate limits, supported transports and service availability are determined by the RPC service configuration. Confirm operational requirements with the service operator before deploying a production integration.</p>
      <h2 id="api-request">3. Request Format</h2>
      <p>A JSON-RPC 2.0 request contains a protocol version, method name, parameters and request identifier.</p>
      <pre><code>{`{\\n  "jsonrpc": "2.0",\\n  "method": "eth_chainId",\\n  "params": [],\\n  "id": 1\\n}`}</code></pre>
      <h2 id="api-curl">4. Example HTTP Request</h2>
      <p>The following example requests the chain ID from the Farm Chain RPC endpoint.</p>
      <pre><code>{`curl -X POST https://rpc.fmcscan.com \\\\\\n  -H "Content-Type: application/json" \\\\\\n  -d '{"jsonrpc":"2.0","method":"eth_chainId","params":[],"id":1}'`}</code></pre>
      <p>The expected chain ID result for Farm Chain is hexadecimal <code>0xa5</code>, which represents decimal 165. Run the request against the live endpoint to confirm current service availability.</p>
      <h2 id="api-response">5. Response Structure</h2>
      <p>A successful JSON-RPC response contains the request identifier and a result value. For example, a chain ID response has this structure:</p>
      <pre><code>{`{\\n  "jsonrpc": "2.0",\\n  "id": 1,\\n  "result": "0xa5"\\n}`}</code></pre>
      <p>An unsuccessful request returns an error object containing a numeric code and a descriptive message. The exact error depends on the RPC implementation and the request.</p>
      <h2 id="api-security">6. Security and Best Practices</h2>
      <ul><li>Use the official RPC endpoint and verify the returned chain ID.</li><li>Handle network failures, timeouts and JSON-RPC errors.</li><li>Do not expose wallet private keys or signing credentials.</li><li>Validate transaction details before signing or submission.</li><li>Use appropriate request limits and retry strategies.</li><li>Do not assume that every Ethereum JSON-RPC method is enabled by the service.</li></ul>
      <h2 id="api-related">7. Related Documentation</h2>
      <ul><li><a href="/api/ethereum">Ethereum JSON-RPC Methods</a></li><li><a href="/api/web3">Web3 Integration</a></li><li><a href="/network/rpc">RPC Endpoints</a></li><li><a href="/network/chain-information">Chain Information</a></li></ul>
    </>
  ) : path === "/api/ethereum" ? (
    <>
      <p>Farm Chain is EVM-compatible and is designed to support Ethereum-style JSON-RPC interaction. The methods below are standard Ethereum JSON-RPC methods commonly used by EVM clients. Their actual availability and behaviour must be confirmed against the live Farm Chain RPC service.</p>
      <div className="warning-box"><strong>Method availability</strong><p>This reference describes standard EVM JSON-RPC methods. It is not a claim that every listed method has been tested or enabled on the Farm Chain RPC endpoint.</p></div>
      <h2 id="ethereum-read">1. Blockchain and Block Queries</h2>
      <table><thead><tr><th>Method</th><th>Purpose</th></tr></thead><tbody><tr><td><code>eth_chainId</code></td><td>Returns the chain ID used for replay-protected transactions.</td></tr><tr><td><code>eth_blockNumber</code></td><td>Returns the latest block number known to the RPC node.</td></tr><tr><td><code>eth_getBlockByNumber</code></td><td>Retrieves a block by its number or tag.</td></tr><tr><td><code>eth_getBlockByHash</code></td><td>Retrieves a block using its hash.</td></tr><tr><td><code>eth_getTransactionByHash</code></td><td>Retrieves transaction information by hash.</td></tr><tr><td><code>eth_getTransactionReceipt</code></td><td>Retrieves the receipt for a transaction.</td></tr></tbody></table>
      <h2 id="ethereum-accounts">2. Account and Balance Queries</h2>
      <table><thead><tr><th>Method</th><th>Purpose</th></tr></thead><tbody><tr><td><code>eth_getBalance</code></td><td>Returns an account balance in wei.</td></tr><tr><td><code>eth_getTransactionCount</code></td><td>Returns the account transaction nonce.</td></tr><tr><td><code>eth_getCode</code></td><td>Returns the contract bytecode at an address.</td></tr><tr><td><code>eth_getStorageAt</code></td><td>Reads a storage position at an account address.</td></tr></tbody></table>
      <h2 id="ethereum-contracts">3. Smart Contract Methods</h2>
      <table><thead><tr><th>Method</th><th>Purpose</th></tr></thead><tbody><tr><td><code>eth_call</code></td><td>Executes a read-only message call without submitting a transaction.</td></tr><tr><td><code>eth_estimateGas</code></td><td>Estimates the gas required for a transaction.</td></tr><tr><td><code>eth_getLogs</code></td><td>Retrieves event logs matching specified filters.</td></tr><tr><td><code>eth_getCode</code></td><td>Retrieves deployed contract bytecode.</td></tr></tbody></table>
      <h2 id="ethereum-transactions">4. Transaction Methods</h2>
      <table><thead><tr><th>Method</th><th>Purpose</th></tr></thead><tbody><tr><td><code>eth_sendRawTransaction</code></td><td>Submits a signed transaction to the network.</td></tr><tr><td><code>eth_gasPrice</code></td><td>Returns the node's suggested gas price.</td></tr><tr><td><code>eth_maxPriorityFeePerGas</code></td><td>Returns a suggested priority fee where supported.</td></tr><tr><td><code>eth_feeHistory</code></td><td>Returns historical fee information where supported.</td></tr></tbody></table>
      <h2 id="ethereum-example">5. Example: Get the Latest Block Number</h2>
      <pre><code>{`{\\n  "jsonrpc": "2.0",\\n  "method": "eth_blockNumber",\\n  "params": [],\\n  "id": 2\\n}`}</code></pre>
      <h2 id="ethereum-tags">6. Block Tags and Parameters</h2>
      <p>Common Ethereum JSON-RPC block tags include <code>latest</code>, <code>earliest</code> and <code>pending</code>. Support for additional tags and optional parameters can vary by node implementation and version.</p>
      <h2 id="ethereum-errors">7. Errors and Compatibility</h2>
      <p>RPC requests may fail because of invalid parameters, unavailable methods, transaction validation errors, insufficient funds, rate limits or connectivity problems. Applications should inspect returned error codes and messages rather than assuming all requests succeed.</p>
      <h2 id="ethereum-links">8. Related Documentation</h2>
      <ul><li><a href="/api">JSON-RPC Overview</a></li><li><a href="/api/web3">Web3 Integration</a></li><li><a href="/developers/contracts">Smart Contract Development</a></li></ul>
    </>
  ) : path === "/api/web3" ? (
    <>
      <p>Web3 libraries allow JavaScript and TypeScript applications to connect to EVM-compatible blockchains. Farm Chain applications can use compatible libraries to read blockchain data, inspect contract state and submit signed transactions.</p>
      <div className="info-box"><strong>Farm Chain connection</strong><p>RPC URL: https://rpc.fmcscan.com<br/>Chain ID: 165<br/>Native currency: FMC</p></div>
      <h2 id="web3-viem">1. Connect Using viem</h2>
      <p>viem is a TypeScript interface for interacting with EVM-compatible networks. The following example creates a public client for reading blockchain information.</p>
      <pre><code>{`import { createPublicClient, http } from "viem";\\nimport { defineChain } from "viem";\\n\\nconst farmChain = defineChain({\\n  id: 165,\\n  name: "Farm Chain",\\n  nativeCurrency: {\\n    name: "FMC",\\n    symbol: "FMC",\\n    decimals: 18\\n  },\\n  rpcUrls: {\\n    default: { http: ["https://rpc.fmcscan.com"] }\\n  }\\n});\\n\\nconst client = createPublicClient({\\n  chain: farmChain,\\n  transport: http()\\n});\\n\\nconst blockNumber = await client.getBlockNumber();\\nconsole.log(blockNumber);`}</code></pre>
      <h2 id="web3-ethers">2. Connect Using ethers</h2>
      <p>The ethers library provides provider and contract interfaces for EVM-compatible networks. This example uses ethers v6.</p>
      <pre><code>{`import { JsonRpcProvider } from "ethers";\\n\\nconst provider = new JsonRpcProvider(\\n  "https://rpc.fmcscan.com",\\n  {\\n    name: "farmchain",\\n    chainId: 165\\n  }\\n);\\n\\nconst network = await provider.getNetwork();\\nconsole.log(network.chainId.toString());`}</code></pre>
      <h2 id="web3-wallet">3. Wallet Connectivity</h2>
      <p>Browser applications can connect to a user-selected wallet through the standard injected provider interface. Request account access only in response to a user action. Always verify the wallet's active chain before requesting a transaction signature.</p>
      <pre><code>{`const accounts = await window.ethereum.request({\\n  method: "eth_requestAccounts"\\n});\\n\\nconst chainId = await window.ethereum.request({\\n  method: "eth_chainId"\\n});\\n\\nconsole.log(accounts, chainId);`}</code></pre>
      <p>The expected Farm Chain chain ID returned in hexadecimal is <code>0xa5</code>. If the wallet is connected to a different network, ask the user to switch networks through the wallet's supported network interface.</p>
      <h2 id="web3-contract">4. Interacting with Smart Contracts</h2>
      <p>Use a contract ABI and deployed contract address to read contract state or submit transactions. Verify the contract address and ABI before interacting with a deployed application.</p>
      <h2 id="web3-transactions">5. Sending Transactions</h2>
      <p>State-changing transactions must be signed by an authorised wallet and submitted to the network. Display transaction details to users, handle wallet rejection and network errors, and wait for confirmation before treating an operation as complete.</p>
      <h2 id="web3-errors">6. Error Handling</h2>
      <ul><li>Handle RPC timeouts and connectivity failures.</li><li>Check the active wallet chain ID.</li><li>Handle insufficient balance and gas estimation errors.</li><li>Handle rejected wallet requests.</li><li>Check transaction receipts and execution status.</li><li>Do not automatically retry transactions without checking whether they were already submitted.</li></ul>
      <h2 id="web3-security">7. Security Recommendations</h2>
      <ul><li>Never request or store a user's private key or recovery phrase.</li><li>Use secure application configuration and trusted dependencies.</li><li>Verify chain ID 165 before submitting Farm Chain transactions.</li><li>Validate contract addresses and transaction parameters.</li><li>Use HTTPS for production application connections.</li></ul>
      <h2 id="web3-links">8. Related Documentation</h2>
      <ul><li><a href="/api">JSON-RPC Overview</a></li><li><a href="/api/ethereum">Ethereum RPC Methods</a></li><li><a href="/developers/contracts">Smart Contract Development</a></li><li><a href="/developers/hardhat">Hardhat Integration</a></li></ul>
    </>
  ) : path === "/ecosystem/farmswap" ? (
    <>
      <p>FarmSwap is the decentralised exchange initiative within the Farm Chain ecosystem. It is intended to provide users with a platform for interacting with digital assets and decentralised trading services connected to Farm Chain.</p>
      <div className="info-box"><strong>Development status</strong><p>FarmSwap is currently in development. Features, supported networks, trading pairs and deployment details may change as implementation progresses.</p></div>
      <h2 id="farmswap-overview">1. Overview</h2>
      <p>The FarmSwap project is intended to provide decentralised exchange functionality for the Farm Chain ecosystem. Its development scope includes an interface for users to interact with supported blockchain networks and decentralised exchange contracts.</p>
      <h2 id="farmswap-architecture">2. Architecture</h2>
      <p>The planned architecture includes a web application, wallet connectivity, blockchain RPC communication and smart contract interactions. The application is designed with an extensible multi-chain architecture in mind.</p>
      <ul><li>Web interface for decentralised exchange operations.</li><li>Wallet connectivity for transaction authorisation.</li><li>RPC connectivity to supported blockchain networks.</li><li>Smart contract interactions for supported exchange operations.</li><li>Transaction tracking through compatible blockchain explorers.</li></ul>
      <h2 id="farmswap-networks">3. Network Integration</h2>
      <p>Farm Chain is the primary ecosystem network for FarmSwap integration. The intended architecture also considers BNB Chain and future EVM-compatible network integrations. Actual network availability must be confirmed from the deployed application.</p>
      <div className="warning-box"><strong>Network availability</strong><p>Do not assume that a network, token pair, bridge or trading route is operational until it is explicitly available in the deployed FarmSwap application.</p></div>
      <h2 id="farmswap-trading">4. Trading and Liquidity</h2>
      <p>Decentralised exchange systems generally use smart contracts to facilitate token swaps and liquidity operations. Available trading functions, pool types, fee structures, routing mechanisms and liquidity incentives depend on the contracts and application version actually deployed by FarmSwap.</p>
      <h2 id="farmswap-security">5. Security Considerations</h2>
      <ul><li>Verify the application domain before connecting a wallet.</li><li>Review token addresses and network selection.</li><li>Read transaction details before approving them.</li><li>Never disclose wallet private keys or recovery phrases.</li><li>Understand smart contract and liquidity risks before interacting with decentralised finance applications.</li></ul>
      <h2 id="farmswap-links">6. Related Resources</h2>
      <ul><li><a href="https://farmchain.org">Farm Chain Website</a></li><li><a href="https://fmcscan.com">FMCScan Block Explorer</a></li><li><a href="/network/connect">Connect to Farm Chain</a></li><li><a href="/developers/contracts">Smart Contract Development</a></li></ul>
    </>
  ) : path === "/ecosystem/fmcscan" ? (
    <>
      <p>FMCScan is the blockchain explorer for Farm Chain. It provides a web interface for inspecting blockchain activity and exploring publicly available network data.</p>
      <div className="info-box"><strong>Official block explorer</strong><p>URL: https://fmcscan.com<br/>Network: Farm Chain<br/>Chain ID: 165<br/>Native token: FMC</p></div>
      <h2 id="fmcscan-purpose">1. Purpose of FMCScan</h2>
      <p>A blockchain explorer makes on-chain information easier to access and understand. Users and developers can use FMCScan to investigate network activity and inspect blockchain records.</p>
      <h2 id="fmcscan-blocks">2. Blocks</h2>
      <p>Block information on an EVM-compatible explorer may include the block number, block hash, timestamp, transaction information and block producer details where available. The displayed fields depend on the explorer's implementation and indexed data.</p>
      <h2 id="fmcscan-transactions">3. Transactions</h2>
      <p>Transaction records can provide information such as the transaction hash, sender, recipient, value, execution status and associated block. Users can search for a transaction hash to inspect its recorded details.</p>
      <h2 id="fmcscan-addresses">4. Address Information</h2>
      <p>Address pages can help users inspect publicly available account activity, balances, transaction history and contract information where supported by the explorer.</p>
      <h2 id="fmcscan-contracts">5. Smart Contracts</h2>
      <p>Contract-related explorer pages may display contract addresses, bytecode, transaction history, events and verified source code where those features are supported and available. Do not assume source-code verification or contract interaction is enabled for every contract.</p>
      <h2 id="fmcscan-search">6. Searching the Explorer</h2>
      <p>Users can enter a blockchain identifier, such as a transaction hash, block number or address, into the explorer search interface when supported. Always verify that the selected result belongs to Farm Chain.</p>
      <h2 id="fmcscan-developers">7. Developer Usage</h2>
      <p>Developers can use FMCScan alongside the Farm Chain RPC endpoint to inspect transactions and review on-chain activity. RPC calls provide programmatic access, while the explorer offers a human-readable interface.</p>
      <h2 id="fmcscan-links">8. Related Resources</h2>
      <ul><li><a href="https://fmcscan.com">Open FMCScan</a></li><li><a href="https://rpc.fmcscan.com">Farm Chain RPC Endpoint</a></li><li><a href="/api">JSON-RPC Overview</a></li><li><a href="/network/chain-information">Chain Information</a></li></ul>
    </>
  ) : path === "/ecosystem/farmwallet" ? (
    <>
      <p>Farm Wallet is the wallet application project associated with the Farm Chain ecosystem. It is intended to provide users with a mobile interface for managing blockchain accounts and interacting with supported networks.</p>
      <h2 id="farmwallet-overview">1. Overview</h2>
      <p>A blockchain wallet allows users to manage cryptographic accounts, view balances and authorise blockchain transactions. Farm Wallet is being developed to support the Farm Chain ecosystem.</p>
      <div className="info-box"><strong>Farm Chain network configuration</strong><p>Network: Farm Chain<br/>Chain ID: 165<br/>RPC URL: https://rpc.fmcscan.com<br/>Native currency: FMC<br/>Decimals: 18<br/>Block explorer: https://fmcscan.com</p></div>
      <h2 id="farmwallet-network">2. Connecting to Farm Chain</h2>
      <p>When Farm Chain is available in the wallet's supported network configuration, users should verify the network name, Chain ID and RPC endpoint before using it. The expected hexadecimal chain ID is <code>0xa5</code>.</p>
      <h2 id="farmwallet-accounts">3. Account Management</h2>
      <p>Wallet account management commonly includes creating or importing an account, viewing public addresses and managing account access. Follow the instructions and security warnings presented by the actual application version. Never share recovery phrases or private keys.</p>
      <h2 id="farmwallet-transactions">4. Sending and Receiving FMC</h2>
      <p>Users can use a compatible wallet to send and receive native FMC when the network and wallet configuration are supported. Always verify the recipient address, selected network and transaction details before approving a transfer.</p>
      <h2 id="farmwallet-security">5. Wallet Security</h2>
      <ul><li>Protect the recovery phrase and private keys.</li><li>Never share secret recovery information with another person or website.</li><li>Install wallet software only from trusted distribution channels.</li><li>Verify the network and recipient address before sending funds.</li><li>Review transaction permissions before approving contract interactions.</li><li>Maintain appropriate device security and software updates.</li></ul>
      <div className="warning-box"><strong>Important security notice</strong><p>Anyone who obtains a wallet's private key or recovery phrase may gain control over its assets. Farm Chain support will never need your recovery phrase.</p></div>
      <h2 id="farmwallet-status">6. Application Availability</h2>
      <p>Wallet features and supported networks depend on the released application version. Consult the official Farm Chain ecosystem announcements for verified release and distribution information.</p>
      <h2 id="farmwallet-links">7. Related Resources</h2>
      <ul><li><a href="https://farmchain.org">Farm Chain Website</a></li><li><a href="https://fmcscan.com">FMCScan Block Explorer</a></li><li><a href="/network/connect">Connect to Farm Chain</a></li><li><a href="/developers">Developer Documentation</a></li></ul>
    </>
  ) : (
    <p>This documentation page is being prepared. Verified technical documentation for Farm Chain will be published here.</p>
  );
  return <ArticleShell title={item.title}>{content}</ArticleShell>;
}

