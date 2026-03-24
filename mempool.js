class Mempool {
    constructor() {
        this.transactions = [];
    }

    addTransaction(tx) {
        this.transactions.push(tx);
    }

    getTransactions() {
        return this.transactions;
    }

    clearPool() {
        this.transactions = [];
    }
}

module.exports = Mempool;