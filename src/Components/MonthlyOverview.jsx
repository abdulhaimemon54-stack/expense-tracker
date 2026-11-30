
import { useContext, useState } from "react";
import Icon from "./Icon";
import ExpenseContext from "../Context/ExpenseContext";

const getMonthKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

const getTransactionMonth = (date) => {
  if (typeof date !== "string") {
    return null;
  }

  const isoDate = /^(\d{4}-\d{2})-\d{2}$/.exec(date);
  if (isoDate) {
    return isoDate[1];
  }

  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? null : getMonthKey(parsedDate);
};

export default function MonthlyOverview() {
  const [selectedMonth, setSelectedMonth] = useState(
    () => getMonthKey(new Date()),
  );

  const {
    transactions,
    currency,
    exchangeRates,
    ratesLoading,
  } = useContext(ExpenseContext);

  const formatCurrency = (amount) => {
    if (ratesLoading || exchangeRates[currency] === undefined) {
      return "Loading...";
    }

    const convertedAmount = Number(amount) * exchangeRates[currency];

    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 2,
    }).format(convertedAmount);
  };

  const monthlyTransactions = transactions.filter((transaction) => {
    return getTransactionMonth(transaction.date) === selectedMonth;
  });

  const addingTransaction = monthlyTransactions.filter((transaction) => {
    return transaction.type === "Income";
  });

  const totalIncome = addingTransaction.reduce((total, transaction) => {
    return total + Number(transaction.amount);
  }, 0);

  const expenseTransaction = monthlyTransactions.filter((transaction) => {
    return transaction.type === "Expense";
  });

  const totalExpense = expenseTransaction.reduce((total, transaction) => {
    return total + Number(transaction.amount);
  }, 0);

  const totalBalance = totalIncome - totalExpense;
  const total = totalIncome + totalExpense;

  const expensePercentage = total === 0 ? 0 : (totalExpense / total) * 100;

  return (
    <section className="min-w-0 rounded-[14px] border border-[#e8ecf7] bg-white/90 p-3.5 shadow-[0_4px_12px_rgba(54,74,137,0.055)] sm:p-4.25">
      <div className="flex items-center gap-2.5">
        <Icon className="shrink-0 text-[#3863f2]" name="chart" />
        <h2 className="whitespace-nowrap text-base font-bold tracking-[-0.35px] text-black sm:text-lg">
          Monthly Overview
        </h2>
      </div>

      <div className="mt-3 flex justify-end">
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="rounded-lg border border-[#dfe5f5] bg-white px-3 py-2 text-sm text-[#233150] outline-none focus:border-[#7794ff]"
        />
      </div>

      <div className="mt-3.75 flex items-center justify-around gap-3 sm:mt-4.75">
        <div
          className="grid size-29 shrink-0 place-items-center rounded-full sm:size-31.5"
          style={{
            background: `conic-gradient(
              #ff6168 0% ${expensePercentage}%,
              #21c894 ${expensePercentage}% 100%
            )`,
          }}
        >
          <div className="flex size-19.5 flex-col items-center justify-center rounded-full bg-white text-[#1c294a] sm:size-21.5">
            <strong className="max-w-full truncate text-sm tracking-[-0.4px] sm:text-base">
              {formatCurrency(totalExpense)}
            </strong>
            <span className="text-[11px] text-[#5d6985]">Expenses</span>
          </div>
        </div>

        <div className="grid gap-3.75">
          <div className="flex items-start gap-2">
            <i className="mt-1 size-2.25 shrink-0 rounded-full bg-[#21c894]" />
            <span className="grid gap-0.5 text-[11px] text-[#5c6884]">
              Income
              <strong className="text-sm text-[#1d2949]">
                {formatCurrency(totalIncome)}
              </strong>
            </span>
          </div>

          <div className="flex items-start gap-2">
            <i className="mt-1 size-2.25 shrink-0 rounded-full bg-[#ff6168]" />
            <span className="grid gap-0.5 text-[11px] text-[#5c6884]">
              Expense
              <strong className="text-sm text-[#1d2949]">
                {formatCurrency(totalExpense)}
              </strong>
            </span>
          </div>

          <div className="flex items-start gap-2">
            <i className="mt-1 size-2.25 shrink-0 rounded-full bg-[#3863f2]" />
            <span className="grid gap-0.5 text-[11px] text-[#5c6884]">
              Net Balance
              <strong className="text-sm text-[#1d2949]">
                {formatCurrency(totalBalance)}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
