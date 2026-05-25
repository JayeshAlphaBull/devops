const form = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const themeToggle = document.getElementById("themeToggle");

const search = document.getElementById("search");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

/* Add Transaction */

form.addEventListener("submit", function(e){

    e.preventDefault();

    const text = document.getElementById("text").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const type = document.getElementById("type").value;

    const transaction = {
        id: Date.now(),
        text,
        amount,
        category,
        type
    };

    transactions.push(transaction);

    updateLocalStorage();

    renderTransactions();

    form.reset();

});

/* Render Transactions */

function renderTransactions(filteredTransactions = transactions){

    transactionList.innerHTML = "";

    let incomeAmount = 0;
    let expenseAmount = 0;

    filteredTransactions.forEach(transaction => {

        const li = document.createElement("li");

        li.classList.add("transaction");
        li.classList.add(transaction.type);

        li.innerHTML = `
            <div>
                <strong>${transaction.text}</strong>
                <br>
                <small>${transaction.category}</small>
            </div>

            <div>
                ₹${transaction.amount}
            </div>

            <button onclick="deleteTransaction(${transaction.id})">
                Delete
            </button>
        `;

        transactionList.appendChild(li);

        if(transaction.type === "income"){
            incomeAmount += transaction.amount;
        }else{
            expenseAmount += transaction.amount;
        }

    });

    income.innerText = `₹${incomeAmount}`;
    expense.innerText = `₹${expenseAmount}`;
    balance.innerText = `₹${incomeAmount - expenseAmount}`;

}

/* Delete Transaction */

function deleteTransaction(id){

    transactions = transactions.filter(transaction => transaction.id !== id);

    updateLocalStorage();

    renderTransactions();

}

/* Local Storage */

function updateLocalStorage(){

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

/* Search */

search.addEventListener("input", function(){

    const value = search.value.toLowerCase();

    const filtered = transactions.filter(transaction =>
        transaction.text.toLowerCase().includes(value)
    );

    renderTransactions(filtered);

});

/* Dark Mode */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

/* Initial Render */

renderTransactions();