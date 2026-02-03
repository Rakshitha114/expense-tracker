const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseTableBody = document.getElementById("expenseTableBody");

let expenses = [];
let editId = null;

// Add / Update Expense
expenseForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = expenseName.value.trim();
    const amount = expenseAmount.value.trim();
    const category = expenseCategory.value;

    if (name === "" || amount === "" || category === "") {
        alert("Please fill all fields");
        return;
    }

    if (editId === null) {
        // ADD
        const expense = {
            id: Date.now(),
            name,
            amount,
            category
        };

        expenses.push(expense);
        displayExpense(expense);
    } else {
        // UPDATE
        expenses = expenses.map(exp => {
            if (exp.id === editId) {
                exp.name = name;
                exp.amount = amount;
                exp.category = category;
            }
            return exp;
        });

        updateRow(editId, name, amount, category);
        editId = null;
    }

    saveToLocalStorage();
    expenseForm.reset();
});

// Display Expense
function displayExpense(expense) {
    const tr = document.createElement("tr");
    tr.setAttribute("data-id", expense.id);

    tr.innerHTML = `
        <td>${expense.name}</td>
        <td>₹${expense.amount}</td>
        <td>${expense.category}</td>
        <td>
            <button class="btn btn-warning btn-sm me-2 edit-btn">Edit</button>
            <button class="btn btn-danger btn-sm delete-btn">Delete</button>
        </td>
    `;

    expenseTableBody.appendChild(tr);
}

// Handle Edit & Delete (Event Delegation)
expenseTableBody.addEventListener("click", function (e) {
    const row = e.target.closest("tr");
    const id = Number(row.getAttribute("data-id"));

    // DELETE
    if (e.target.classList.contains("delete-btn")) {
        expenses = expenses.filter(exp => exp.id !== id);
        row.remove();
        saveToLocalStorage();
    }

    // EDIT
    if (e.target.classList.contains("edit-btn")) {
        const expense = expenses.find(exp => exp.id === id);

        expenseName.value = expense.name;
        expenseAmount.value = expense.amount;
        expenseCategory.value = expense.category;

        editId = id;
    }
});

// Update row after edit
function updateRow(id, name, amount, category) {
    const row = document.querySelector(`tr[data-id="${id}"]`);
    row.children[0].textContent = name;
    row.children[1].textContent = `₹${amount}`;
    row.children[2].textContent = category;
}

// Save to Local Storage (no fetch on reload)
function saveToLocalStorage() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}
