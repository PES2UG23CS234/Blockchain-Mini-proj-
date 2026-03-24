const Blockchain = require("./blockchain");

const energyChain = new Blockchain();

energyChain.createBlockFromTransactions([
    { from: "A", to: "B", amount: 50 }
]);

energyChain.createBlockFromTransactions([
    { from: "B", to: "C", amount: 30 }
]);

console.log(JSON.stringify(energyChain, null, 2));

console.log("Is chain valid?", energyChain.isChainValid());

energyChain.chain[1].transactions[0].amount = 1000;

console.log("After tampering:");
console.log("Is chain valid?", energyChain.isChainValid());