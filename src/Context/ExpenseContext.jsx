import { createContext, useState, useEffect } from "react";

const starterTransactions = [
  ["Burger", "Food", "Expense", 15, "Nov 20, 2026", "2026-11-20"],
  ["Monthly Salary", "Salary", "Income", 2500, "Nov 18, 2026", "2026-11-18"],
  ["Shoes", "Shopping", "Expense", 120, "Nov 17, 2026", "2026-11-17"],
  ["Petrol", "Transport", "Expense", 60, "Nov 16, 2026", "2026-11-16"],
  ["Electricity Bill", "Bills", "Expense", 75, "Nov 15, 2026", "2026-11-15"],
];

const isStarterTransaction = (transaction) =>
  transaction.id?.startsWith("seed-") ||
  starterTransactions.some(
    ([title, category, type, amount, ...dates]) =>
      transaction.title === title &&
      transaction.category === category &&
      transaction.type === type &&
      Number(transaction.amount) === amount &&
      dates.includes(transaction.date),
  );

const dashboardData = {
  categories: [
    { name: "Food", icon: "utensils", tone: "rose" },
    { name: "Shopping", icon: "bag", tone: "violet" },
    { name: "Transport", icon: "car", tone: "blue" },
    { name: "Bills", icon: "receipt", tone: "orange" },
    { name: "Other", icon: "dots", tone: "green" },
    { name: "Salary", icon: "wallet", tone: "green" },
  ],
};

const ExpenseContext = createContext();

const ExpenseProvider = ({ children }) => {
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    if (!savedTransactions) {
      return [];
    }

    const parsedTransactions = JSON.parse(savedTransactions);

    return parsedTransactions
      .filter((transaction) => !isStarterTransaction(transaction))
      .map((transaction) => ({
        ...transaction,
        id: transaction.id || crypto.randomUUID(),
      }));
  });
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem("currency") || "PKR";
  });
  const [exchangeRates, setExchangeRates] = useState({});
  const [ratesLoading, setRatesLoading] = useState(true);
  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);
  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        setRatesLoading(true);

        const response = await fetch(
          "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/pkr.json",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch exchange rates");
        }

        const data = await response.json();

        setExchangeRates({
          PKR: 1,
          USD: data.pkr.usd,
          GBP: data.pkr.gbp,
          SAR: data.pkr.sar,
        });
      } catch (error) {
        console.error("Currency API Error:", error);
      } finally {
        setRatesLoading(false);
      }
    };

    fetchExchangeRates();
  }, []);
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);
  return (
    <ExpenseContext.Provider
      value={{
        editingTransaction,
        currency,
        setCurrency,
        setEditingTransaction,
        exchangeRates,
        ratesLoading,
        transactions,
        setTransactions,
        categories: dashboardData.categories,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export { ExpenseProvider };
export default ExpenseContext;
