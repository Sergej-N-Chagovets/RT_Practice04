import { ethers } from "ethers";
import './App.css'
import BalanceReader from './BalanceReader'
import BlockExplorer from './BlockExplorer'
import VendingMachine from './VendingMachine'
import ERC20Token from './ERC20Token'

const providerUrl = "https://ethereum-sepolia-rpc.publicnode.com";
const provider = new ethers.JsonRpcProvider(providerUrl);

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Ethereum Block Explorer</h1>
        <p>Interact with Ethereum blockchain using ethers.js</p>
      </header>
      
      <main className="app-main">
        <BalanceReader provider={provider} />
        <BlockExplorer provider={provider} />
        <VendingMachine provider={provider} />
        <ERC20Token provider={provider} />
      </main>
    </div>
  )
}

export default App