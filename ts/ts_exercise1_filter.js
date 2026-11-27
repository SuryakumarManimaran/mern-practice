"use strict";
const expenses = [
    { name: "Groceries", amount: 150, category: "Food" },
    { name: "Electricity Bill", amount: 75, category: "Utilities" },
    { name: "Internet Bill", amount: 50, category: "Utilities" },
    { name: "Rent", amount: 1200, category: "Housing" },
    { name: "Movie Tickets", amount: 50, category: "Entertainment" },
];
function filterExpensesByCategory(list) {
    return list.filter((data, e) => data.category === "Utilities");
}
console.log(filterExpensesByCategory(expenses));
