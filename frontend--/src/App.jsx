import { useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const addExpense = (e) => {
    e.preventDefault();

    if (!amount || !description || !date) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category,
      description,
      date,
    };

    setExpenses([...expenses, newExpense]);

    setAmount("");
    setDescription("");
    setDate("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h1>FinSight</h1>

        <p className="menu active">Dashboard</p>
        <p className="menu">Expenses</p>
        <p className="menu">Budget</p>
      </aside>

      {/* Main Content */}
      <main className="main">

        <div className="header">
          <div>
            <h2>Personal Expense Analyzer</h2>
            <p>Track and understand where your money goes.</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="cards">

          <div className="card">
            <p>Total Spent</p>
            <h2>₹{totalExpenses}</h2>
          </div>

          <div className="card">
            <p>This Month</p>
            <h2>₹{totalExpenses}</h2>
          </div>

          <div className="card">
            <p>Transactions</p>
            <h2>{expenses.length}</h2>
          </div>

        </div>

        {/* Add Expense */}
        <section className="section">

          <h2>Add Expense</h2>

          <form onSubmit={addExpense} className="expense-form">

            <div>
              <label>Amount</label>
              <input
                type="number"
                placeholder="₹500"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div>
              <label>Category</label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Education</option>
                <option>Entertainment</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label>Description</label>

              <input
                type="text"
                placeholder="Dinner"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label>Date</label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <button type="submit">
              + Add Expense
            </button>

          </form>

        </section>

        {/* Transactions */}
        <section className="section">

          <h2>Recent Expenses</h2>

          {expenses.length === 0 ? (
            <p className="empty">
              No expenses yet. Add your first expense above.
            </p>
          ) : (
            <div className="transactions">

              {expenses.map((expense) => (

                <div className="transaction" key={expense.id}>

                  <div>
                    <h3>{expense.description}</h3>
                    <p>
                      {expense.category} • {expense.date}
                    </p>
                  </div>

                  <div className="transaction-right">

                    <strong>
                      - ₹{expense.amount}
                    </strong>

                    <button
                      className="delete"
                      onClick={() => deleteExpense(expense.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default App;