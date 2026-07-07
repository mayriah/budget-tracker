// 1. Select the DOM elements we need to interact with
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseCategoryInput = document.getElementById('expense-category');
const addExpenseBtn = document.querySelector('.expense-section button');
const expensesContainer = document.getElementById('expenses');

// 2. Load existing expenses from localStorage, or start with an empty list
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Save expenses back to localStorage helper
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// 3. Render function to display the list of expenses in the DOM
function renderExpenses() {
    // Clear current contents of the expenses container but keep the heading
    expensesContainer.innerHTML = '<h2>Your Expenses</h2>';

    if (expenses.length === 0) {
        const noExpensesMsg = document.createElement('p');
        noExpensesMsg.textContent = 'No expenses yet.';
        expensesContainer.appendChild(noExpensesMsg);
        renderTotal(0);
        return;
    }

    const listElement = document.createElement('ul');
    listElement.className = 'expense-list';

    let totalSum = 0;

    expenses.forEach((expense, index) => {
        totalSum += expense.amount;

        const itemElement = document.createElement('li');
        itemElement.className = 'expense-item';
        itemElement.innerHTML = `
            <div class="expense-details">
                <strong>${expense.name}</strong> 
                <span class="category-tag">${expense.category}</span>
            </div>
            <div class="expense-val">
                <span class="amount-val">$${expense.amount.toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteExpense(${index})">×</button>
            </div>
        `;
        listElement.appendChild(itemElement);
    });

    expensesContainer.appendChild(listElement);
    renderTotal(totalSum);
}

// 4. Update the total expenses display dynamically
function renderTotal(total) {
    const totalDiv = document.createElement('div');
    totalDiv.className = 'total-container';
    totalDiv.innerHTML = `<h3>Total Expenses: <span>$${total.toFixed(2)}</span></h3>`;
    expensesContainer.appendChild(totalDiv);
}

// 5. Event Listener to handle adding new expenses
addExpenseBtn.addEventListener('click', () => {
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    const category = expenseCategoryInput.value.trim();

    // Basic Validation
    if (!name || isNaN(amount) || amount <= 0 || !category) {
        alert('Please fill out all fields with valid information.');
        return;
    }

    // Push the new expense object to our state array
    expenses.push({ name, amount, category });
    
    // Save to local storage and refresh the UI
    saveExpenses();
    renderExpenses();

    // Reset inputs
    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseCategoryInput.value = '';
});

// 6. Delete function to remove an expense
window.deleteExpense = function(index) {
    expenses.splice(index, 1);
    saveExpenses();
    renderExpenses();
};

// Initial call to display any stored expenses when page loads
renderExpenses();
