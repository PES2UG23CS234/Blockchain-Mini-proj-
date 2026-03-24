const contractExecution = require('./smartContract');
const ledger = require('./ledger');

function checkPendingSpending(tx, mempool) {
    let pendingSpent = 0;

    mempool.forEach(t => {
        if (t.from === tx.from) {
            pendingSpent += t.total_cost;
        }
    });

    const available = ledger.balances[tx.from] - pendingSpent;

    return available >= tx.total_cost;
}

function validateTransaction(tx, mempool) {
    if (!tx.from || !tx.to) {
        return { valid: false, reason: "Invalid users" };
    }

    if (tx.energy_units <= 0) {
        return { valid: false, reason: "Invalid energy units" };
    }

    const contractResult = contractExecution(tx);

    if (!contractResult.valid) {
        return contractResult;
    }

    if (!checkPendingSpending(tx, mempool)) {
        return { valid: false, reason: "Double spending detected" };
    }

    return { valid: true };
}

module.exports = validateTransaction;
