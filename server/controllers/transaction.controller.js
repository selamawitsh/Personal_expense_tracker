import transactionModel from "../models/transaction.model.js";



const getTransactions = async (req, res) => {
  try {
    const transactions = await transactionModel.find({ userId: req.userId });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addTransaction = async (req, res) => {
  const { title, category, date, amount } = req.body;
  const userId = req.userId;

  if (!title || !category || !date || !amount) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const transaction = new transactionModel({
      title,
      category,
      date,
      amount,
      userId,
    });
    console.log('userId:', userId);
    console.log('transaction data:', { title, category, date, amount });


    const saved_transaction = await transaction.save();
    res.status(201).json(saved_transaction);
  } catch (err) {
    console.error("Error saving transaction:", err);
    res.status(500).json({ message: err.message });
  }
};


const updateTransaction = async (req, res) => {
  const { id } = req.params;
  const { title, category, date, amount } = req.body;
  const userId = req.userId;

  try {
    const updated = await transactionModel.findOneAndUpdate(
      { _id: id, userId },
      { title, category, date, amount },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Transaction not found or unauthorized" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete transaction for authenticated user
const deleteTransaction = async (req, res) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    const deleted = await transactionModel.findOneAndDelete({ _id: id, userId });

    if (!deleted) {
      return res.status(404).json({ message: "Transaction not found or unauthorized" });
    }

    res.json({ message: "Transaction deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export { getTransactions, addTransaction, updateTransaction, deleteTransaction };

