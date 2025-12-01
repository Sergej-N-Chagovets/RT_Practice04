import { useState, useEffect } from "react";
import Block from "./Block";

function BlockExplorer({ provider }) {
  const [blockNumber, setBlockNumber] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getBlockNumber() {
      try {
        const latestBlockNum = await provider.getBlockNumber();
        console.log("latest block: ", latestBlockNum);
        setBlockNumber(latestBlockNum);
      } catch (error) {
        console.error("Error fetching block number:", error);
      } finally {
        setLoading(false);
      }
    }
    
    getBlockNumber();
    
    // Опционально: обновлять номер блока каждые 15 секунд
    const interval = setInterval(getBlockNumber, 15000);
    return () => clearInterval(interval);
  }, [provider]);

  if (loading) {
    return (
      <div className="container">
        <h1>Block Explorer</h1>
        <p>Loading latest block...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Block Explorer</h1>
      <p><strong>Latest Block:</strong> {blockNumber}</p>
      
      <h3>Recent Blocks:</h3>
      {[0, 1, 2].map(offset => (
        <Block
          key={blockNumber - offset}
          blocknum={blockNumber - offset}
          provider={provider}
        />
      ))}
    </div>
  );
}

export default BlockExplorer;