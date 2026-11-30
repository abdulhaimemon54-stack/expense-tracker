
import { useContext, useState } from "react";
import ExpenseContext from "../Context/ExpenseContext";
import Icon from "./Icon";

const categoryColors = {
  Food: "bg-[#ffe3e7] text-[#e34f5d]",
  Salary: "bg-[#d9f9e9] text-[#069768]",
  Shopping: "bg-[#f0e2ff] text-[#9c3cf0]",
  Transport: "bg-[#e0ebff] text-[#2764dd]",
  Bills: "bg-[#fff0dd] text-[#e87516]",
};

export default function RecentTransactions() {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    transactions,
    setTransactions,
    setEditingTransaction,
    currency,
    exchangeRates,
    ratesLoading,
    categories,
  } = useContext(ExpenseContext);

  const [selectedCategory, setSelectedCategory] = useState("All");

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

  const filteredTransactions = transactions.filter((transaction) => {
    const matchCategory =
      selectedCategory === "All" ||
      transaction.category === selectedCategory;

    const matchSearch = transaction.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });

  const deleteTransaction = (id) => {
    const deleteSelection = transactions.filter((transaction) => {
      return transaction.id !== id;
    });
    setTransactions(deleteSelection);
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-[14px] border border-[#e8ecf7] bg-white/90 py-3.25 shadow-[0_4px_12px_rgba(54,74,137,0.055)] sm:py-3.75">
      <div className="flex flex-col gap-2.5 px-3.25 pb-2.75 sm:flex-row sm:items-end sm:justify-between sm:px-4 sm:pb-3">
        <div className="flex items-center gap-2.5">
          <Icon className="shrink-0 text-[#3863f2]" name="list" />
          <h2 className="whitespace-nowrap text-base font-bold tracking-[-0.35px] text-[#18264a] sm:text-lg">
            Recent Transactions
          </h2>
        </div>

        <label className="relative block w-full sm:flex-1">
          <Icon
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7b87a0]"
            name="search"
            size={17}
          />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search transactions"
            className="h-9.5 w-full rounded-lg border border-[#dfe5f5] bg-white pl-8 pr-2.5 text-xs text-[#233150] outline-none placeholder:text-[#8892aa] focus:border-[#7794ff]"
            placeholder="Search transactions..."
            type="text"
          />
        </label>

        <label className="flex w-full items-center justify-between gap-2.5 whitespace-nowrap text-[11px] text-[#5d6984] sm:w-auto">
          Filter by Category
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-8.5 w-27.5 rounded-lg border border-[#dfe5f5] bg-white px-2.25 text-xs text-[#233150] outline-none focus:border-[#7794ff] sm:w-22.5"
          >
            <option>All</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-152.5 border-collapse text-left">
          <thead className="bg-[#f3f5fc]">
            <tr>
              {["Title", "Category", "Type", "Amount", "Date", "Action"].map(
                (heading) => (
                  <th
                    className="whitespace-nowrap px-2.5 py-2 text-[11px] font-bold text-[#24304d] first:pl-4.5"
                    key={heading}
                  >
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr
                  className="border-b border-[#f0f2f8] last:border-0"
                  key={transaction.id}
                >
                  <td className="whitespace-nowrap px-2.5 py-2 first:pl-4.5">
                    <span className="inline-flex items-center gap-2.25 text-xs text-[#1e2b4a]">
                      <span className="grid w-5.75 place-items-center">
                        <Icon name={transaction.icon} size={17} />
                      </span>
                      {transaction.title}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-2.5 py-2">
                    <span
                      className={`inline-block rounded-lg px-2.25 py-1 text-[10px] font-semibold ${categoryColors[transaction.category] ?? "bg-[#f1f3f8] text-[#526284]"}`}
                    >
                      {transaction.category}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-2.5 py-2">
                    <span
                      className={`inline-block rounded-lg px-2.25 py-1 text-[10px] font-semibold ${transaction.type === "Income" ? "bg-[#d9f9e9] text-[#069768]" : "bg-[#ffe3e7] text-[#e34f5d]"}`}
                    >
                      {transaction.type}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-2.5 py-2 text-xs font-bold text-[#1e2b4a]">
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td className="whitespace-nowrap px-2.5 py-2 text-[11px] text-[#586582]">
                    {transaction.date}
                  </td>

                  <td className="whitespace-nowrap px-2.5 py-2">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingTransaction(transaction)}
                        className="cursor-pointer grid size-7 place-items-center rounded-md text-[#3863f2]"
                        type="button"
                        aria-label={`Edit ${transaction.title}`}
                      >
                        <Icon name="edit" size={17} />
                      </button>

                      <button
                        onClick={() => deleteTransaction(transaction.id)}
                        className="cursor-pointer grid size-7 place-items-center rounded-md text-[#ff4d57]"
                        type="button"
                        aria-label={`Delete ${transaction.title}`}
                      >
                        <Icon name="trash" size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="py-8 text-center text-sm text-gray-500"
                >
                  {transactions.length === 0
                    ? "No transactions yet. Add your first transaction to get started!"
                    : "No matching transactions found. Try another Search or Category."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
