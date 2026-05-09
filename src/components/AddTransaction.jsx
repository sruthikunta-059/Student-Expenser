import { useState } from "react";

function AddTransaction({ addTransaction }) {

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const addIncome = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: +amount
    };

    addTransaction(newTransaction);

    setText("");
    setAmount("");
  };

  const addExpense = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: -Math.abs(amount)
    };

    addTransaction(newTransaction);

    setText("");
    setAmount("");
  };

  return (
    <div>

      <h3>Add Transaction</h3>

      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
      />

      <div className="btn-group">

        <button className="income-btn" onClick={addIncome}>
          Add Income
        </button>

        <button className="expense-btn" onClick={addExpense}>
          Add Expense
        </button>

      </div>

    </div>
  );
}

export default AddTransaction;