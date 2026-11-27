const expenses = [
    { name: "Tea", amount: 20, category: "Food" },
    { name: "Bus", amount: 40, category: "Travel" },
    { name: "Lunch", amount: 100, category: "Food" },
    { name: "Petrol", amount: 200, category: "Travel" }
];

// const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
// console.log(total);

// const food = expenses.filter((e) => e.category === "Food");
// console.log(food);

// console.log(food.length);

const names = expenses.map((e) => e.name);
console.log(names);

const bigexpense = expenses.reduce((max, expense) => {
    return expense.amount > max ? expense.amount : max;
}, 0);

console.log(bigexpense);