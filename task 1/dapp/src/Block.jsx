import React, { useState, useEffect } from 'react';

function Block({ blocknum, provider }) {
  const [open, setOpen] = useState(false);
  const [block, setBlock] = useState(null);
  const [loading, setLoading] = useState(false);

  function toggle() { 
    setOpen(!open); 
  }

  useEffect(() => {
    async function getBlock() {
      if (!block && open) {
        setLoading(true);
        try {
          const blockInfo = await provider.getBlock(blocknum, true); // true для получения полных транзакций
          console.log(blockInfo);
          setBlock(blockInfo);
        } catch (err) {
          console.error("Error fetching block:", err);
        } finally {
          setLoading(false);
        }
      }
    }
    getBlock();
  }, [open, blocknum, provider, block]);

  return (
    <div className="block-container">
      <hr/>
      <button onClick={toggle} className="block-button">
        Block # {blocknum} {loading ? "(Loading...)" : ""}
      </button>
      {open && block && (
        <div className="block-details">
          <p><strong>Block hash:</strong> {block.hash}</p>
          <p><strong>Parent hash:</strong> {block.parentHash}</p>
          <p><strong>Number of transactions:</strong> {block.transactions ? block.transactions.length : 0}</p>
          <p><strong>Timestamp:</strong> {new Date(block.timestamp * 1000).toLocaleString()}</p>
          <p><strong>Gas used:</strong> {block.gasUsed?.toString()}</p>
          <p><strong>Gas limit:</strong> {block.gasLimit?.toString()}</p>
          <p><strong>Miner:</strong> {block.miner}</p>
        </div>
      )}
    </div>
  );
}

export default Block;