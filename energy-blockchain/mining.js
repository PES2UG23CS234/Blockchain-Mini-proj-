function mineBlock(block, difficulty) {
    while (!block.hash.startsWith("0".repeat(difficulty))) {
        block.nonce++;
        block.hash = block.calculateHash();
    }

    console.log("Block mined:", block.hash);
}

module.exports = mineBlock;