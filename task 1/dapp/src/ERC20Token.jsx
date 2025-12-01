import { useState, useEffect } from "react";
import { ethers } from "ethers";

// Пример ERC20 контракта (USDC на Sepolia)
const tokenAddress = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";

// Стандартный ABI для ERC20 токенов
const abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address to, uint amount) returns (bool)",
  "event Transfer(address indexed from, address indexed to, uint amount)"
];

function ERC20Token({ provider }) {
  const [tokenInfo, setTokenInfo] = useState({
    name: "",
    symbol: "",
    decimals: 0,
    totalSupply: 0
  });
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("0");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchTokenInfo() {
      try {
        const contract = new ethers.Contract(tokenAddress, abi, provider);
        
        const [name, symbol, decimals, totalSupply] = await Promise.all([
          contract.name(),
          contract.symbol(),
          contract.decimals(),
          contract.totalSupply()
        ]);

        setTokenInfo({
          name,
          symbol,
          decimals,
          totalSupply: ethers.formatUnits(totalSupply, decimals)
        });
      } catch (error) {
        console.error("Error fetching token info:", error);
      }
    }

    fetchTokenInfo();
  }, [provider]);

  async function checkBalance() {
    if (!address) return;
    
    setLoading(true);
    try {
      const contract = new ethers.Contract(tokenAddress, abi, provider);
      const balance = await contract.balanceOf(address);
      setBalance(ethers.formatUnits(balance, tokenInfo.decimals));
    } catch (error) {
      console.error("Error fetching balance:", error);
      setBalance("Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container token">
      <h1>ERC20 Token Explorer</h1>
      
      <div className="token-info">
        <h2>Token Information</h2>
        <p><strong>Name:</strong> {tokenInfo.name}</p>
        <p><strong>Symbol:</strong> {tokenInfo.symbol}</p>
        <p><strong>Decimals:</strong> {tokenInfo.decimals}</p>
        <p><strong>Total Supply:</strong> {tokenInfo.totalSupply} {tokenInfo.symbol}</p>
        <p><strong>Contract Address:</strong> {tokenAddress}</p>
      </div>

      <div className="balance-checker">
        <h2>Check Balance</h2>
        <label>
          Wallet Address:
          <input 
            placeholder="Enter wallet address" 
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </label>
        <button onClick={checkBalance} disabled={loading || !address}>
          {loading ? "Checking..." : "Check Balance"}
        </button>
        {balance !== "0" && (
          <div className="balance-result">
            <strong>Balance:</strong> {balance} {tokenInfo.symbol}
          </div>
        )}
      </div>
    </div>
  );
}

export default ERC20Token;