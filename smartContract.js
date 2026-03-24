const ledger = require('./ledger');

function contractExecution(tx) {
    const senderBalance = ledger.balances[tx.from];
    const producerEnergy = ledger.energySupply[tx.to];

    if (!senderBalance) {
        return { valid: false, reason: "Consumer not found" };
    }

    if (!producerEnergy) {
        return { valid: false, reason: "Producer not found" };
    }

    if (senderBalance < tx.total_cost) {
        return { valid: false, reason: "Insufficient balance" };
    }

    if (producerEnergy < tx.energy_units) {
        return { valid: false, reason: "Insufficient energy" };
    }

    return {
        valid: true,
        cost: tx.total_cost
    };
}

module.exports = contractExecution;