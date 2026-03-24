class Transaction {
    constructor(from, to, energy_units, rate) {
        this.from = from;
        this.to = to;
        this.energy_units = energy_units;
        this.rate = rate;
        this.total_cost = energy_units * rate;
        this.timestamp = Date.now();
        this.status = "pending";
    }
}

module.exports = Transaction;