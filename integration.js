const Blockchain = require('./blockchain');
const { createTransaction, pool } = require('./transactionManager');

const energyChain = new Blockchain();

// Create transactions
createTransaction("consumer1", "producer1", 10, 2);
createTransaction("consumer1", "producer1", 20, 2);

// Debug pool before mining
console.log("Pool before mining:", pool.getTransactions());

// Mine pending transactions
energyChain.createBlockFromTransactions(pool.getTransactions());

// Clear mempool after mining
pool.clearPool();

// Print blockchain
console.log(JSON.stringify(energyChain, null, 2));

// Validate chain
console.log("Chain valid:", energyChain.isChainValid());

