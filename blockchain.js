const Block = require("./block");
const mineBlock = require("./mining");

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 4;
    }

    // 3.1 Genesis Block
    createGenesisBlock() {
        return new Block(0, Date.now(), [], "0");
    }

    // Get latest block
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // 3.2 Add Block (Mining + Linking)
    addBlock(newBlock) {
        newBlock.previousHash = this.getLatestBlock().hash;

        mineBlock(newBlock, this.difficulty);

        this.chain.push(newBlock);
    }

    // Create block from transactions (integration point)
    createBlockFromTransactions(transactions) {
        const newBlock = new Block(
            this.chain.length,
            Date.now(),
            transactions
        );

        this.addBlock(newBlock);
    }

    // 3.3 Validate Chain
    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const current = this.chain[i];
            const previous = this.chain[i - 1];

            if (current.hash !== current.calculateHash()) {
                return false;
            }

            if (current.previousHash !== previous.hash) {
                return false;
            }
        }
        return true;
    }
}

module.exports = Blockchain;