const Transaction = require('./transaction');
const validateTransaction = require('./validator');

let mempool = [];

// Basic valid transaction
const tx1 = new Transaction("consumer1", "producer1", 100, 2);
const result1 = validateTransaction(tx1, mempool);
console.log("Test 1 - Valid Transaction:", result1);

if (result1.valid) {
    mempool.push(tx1);
}

// Insufficient balance
const tx2 = new Transaction("consumer1", "producer1", 500, 10);
const result2 = validateTransaction(tx2, mempool);
console.log("Test 2 - Insufficient Balance:", result2);

// Insufficient producer energy
const tx3 = new Transaction("consumer1", "producer1", 200, 2);
const result3 = validateTransaction(tx3, mempool);
console.log("Test 3 - Insufficient Producer Energy:", result3);

// Invalid user
const tx4 = new Transaction("fakeConsumer", "producer1", 10, 2);
const result4 = validateTransaction(tx4, mempool);
console.log("Test 4 - Invalid User:", result4);

// Double spending
// The first transaction tx1 is already in the mempool. Now add another transaction
const tx5a = new Transaction("consumer1", "producer1", 40, 2); 
const result5a = validateTransaction(tx5a, mempool);
console.log("Test 5a - Pending Transaction:", result5a);

if (result5a.valid) {
    mempool.push(tx5a);
}

// Now try another transaction that exceeds remaining balance
const tx5b = new Transaction("consumer1", "producer1", 50, 5); 
const result5b = validateTransaction(tx5b, mempool);
console.log("Test 5b - Double Spending:", result5b);