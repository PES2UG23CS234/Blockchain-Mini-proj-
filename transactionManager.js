const Transaction = require('./transaction');
const validateTransaction = require('./validator');
const Mempool = require('./mempool');

const pool = new Mempool();

function createTransaction(from, to, units, rate) {
    const tx = new Transaction(from, to, units, rate);

    const result = validateTransaction(tx, pool.getTransactions());

    if (result.valid) {
        tx.status = "validated";
        pool.addTransaction(tx);
        console.log("Transaction added");
    } else {
        tx.status = "rejected";
        console.log(result.reason);
    }
}

module.exports = { createTransaction, pool };