"use strict";
const income = [
    { source: "salary", amount: 10000 },
    { source: "pocket money", amount: 3000 }
];
const expense = [
    { name: "loan emi", amount: 5000 },
    { name: "recharge", amount: 1000 },
    { name: "rent", amount: 3000 }
];
function totalExpenses(exp) {
    return exp.reduce((sum, value) => sum + value.amount, 0);
}
function totalIncomes(inc) {
    return inc.reduce((sum, value) => sum + value.amount, 0);
}
function calculateBalance() {
    let totExp = totalExpenses(expense);
    let totInc = totalIncomes(income);
    let balance = totInc - totExp;
    console.log("Total Income:", totInc);
    console.log("Total Expenses:", totExp);
    console.log("Remaining Balance:", balance);
    return balance;
}
const finalBalance = calculateBalance();
