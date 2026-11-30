
import { useContext, useState } from "react";
import Icon from "./Icon";
import ExpenseContext from "../Context/ExpenseContext";

export default function TransactionForm() {
  const { editingTransaction } = useContext(ExpenseContext);

  return (
    <TransactionFormFields
      key={editingTransaction ? `edit-${editingTransaction.id}` : "new"}
    />
  );
}

function TransactionFormFields() {
  const {
    transactions,
    setEditingTransaction,
    editingTransaction,
    setTransactions,
    categories,
    currency,
    exchangeRates,
    ratesLoading,
  } = useContext(ExpenseContext);

  const [currentType, setCurrentType] = useState(
    editingTransaction?.type ?? "Expense",
  );
  const [currentCategory, setCurrentCategory] = useState(
    editingTransaction?.category ?? "Food",
  );
  const [currentTitle, setCurrentTitle] = useState(
    editingTransaction?.title ?? "",
  );
  const [amountDraft, setAmountDraft] = useState(null);
  const [amountCurrency, setAmountCurrency] = useState(currency);
  const [titleError, setTitleError] = useState("");
  const [amountError, setAmountError] = useState("");

  const rate = exchangeRates[currency];
  const draftRate = exchangeRates[amountCurrency];
  let amount = amountDraft ?? "";

  if (amountDraft === null && editingTransaction && Number.isFinite(rate)) {
    amount = (Number(editingTransaction.amount) * rate).toString();
  } else if (
    amountDraft !== null &&
    amountDraft !== "" &&
    Number.isFinite(Number(amountDraft)) &&
    Number.isFinite(rate) &&
    Number.isFinite(draftRate)
  ) {
    amount = (Number(amountDraft) * rate) / draftRate;
    amount = amount.toString();
  }

  const date = new Date();
  const updateDate = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
  const formDate = editingTransaction?.date || updateDate;

  const addTransaction = () => {
    if (!currentTitle.trim()) {
      setTitleError("Please Enter a title");
      return;
    }

    const parsedAmount = Number(amount);

    if (!amount || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setAmountError("Please Enter a valid Amount");
      return;
    }

    if (ratesLoading || !Number.isFinite(rate) || rate <= 0) {
      setAmountError("Exchange rate is not available. Please try again.");
      return;
    }

    setTitleError("");
    setAmountError("");

    const result = categories.find((item) => item.name === currentCategory);

    const amountInPKR = parsedAmount / rate;

    const newTransaction = {
      icon: result?.icon ?? "dots",
      id: editingTransaction ? editingTransaction.id : crypto.randomUUID(),
      title: currentTitle,
      amount: amountInPKR,
      type: currentType,
      category: currentCategory,
      date: editingTransaction?.date || updateDate,
    };

    if (editingTransaction) {
      const updatedTransactions = transactions.map((transaction) => {
        if (transaction.id === editingTransaction.id) {
          return newTransaction;
        }

        return transaction;
      });

      setTransactions(updatedTransactions);
      setEditingTransaction(null);
    } else {
      setTransactions([...transactions, newTransaction]);
    }

    setCurrentTitle("");
    setAmountDraft(null);
    setAmountCurrency(currency);
    setCurrentCategory("Food");
    setCurrentType("Expense");
    setTitleError("");
    setAmountError("");
  };

  return (
    <section className="min-w-0 rounded-[14px] border border-[#e8ecf7] bg-white/90 p-3.5 shadow-[0_4px_12px_rgba(54,74,137,0.055)] sm:p-4.25">
      <div className="flex items-center gap-2.5">
        <span className="grid size-7.75 shrink-0 place-items-center rounded-full bg-[#3963f5] text-white">
          <Icon name="plus" size={19} />
        </span>
        <h2 className="text-base font-bold tracking-[-0.35px] text-[#18264a] sm:text-lg">
          {editingTransaction ? "Edit Transaction" : "Add New Transaction"}
        </h2>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTransaction();
        }}
        className="mt-3.25 grid grid-cols-1 items-start gap-2.75 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 sm:gap-3"
      >
        <label className="grid min-w-0 gap-1.5 text-xs font-semibold text-[#1d2948] sm:col-span-2 2xl:col-span-1">
          Title
          <input
            id="transaction-title"
            value={currentTitle}
            onChange={(e) => {
              const value = e.target.value;
              setCurrentTitle(value);

              if (value.trim()) {
                setTitleError("");
              }
            }}
            aria-invalid={Boolean(titleError)}
            aria-describedby={
              titleError ? "transaction-title-error" : undefined
            }
            className={`h-9.5 min-w-0 rounded-lg border bg-white px-2.5 font-normal text-[#233150] outline-none transition placeholder:text-[#8892aa] ${
              titleError
                ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                : "border-[#dfe5f5] focus:border-[#7794ff] focus:ring-2 focus:ring-[#7794ff]/10"
            }`}
            type="text"
            placeholder="e.g. Pizza, Electricity Bill..."
          />

          <div>
            {titleError && (
              <p
                id="transaction-title-error"
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-rose-100 bg-rose-50 px-2.5 py-2 text-xs font-medium leading-4 text-rose-700"
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-rose-100 text-[10px] font-bold text-rose-700">
                  !
                </span>
                {titleError}
              </p>
            )}
          </div>
        </label>

        <label className="grid min-w-0 gap-1.5 text-xs font-semibold text-[#1d2948]">
          Amount
          <div
            className={`flex h-9.5 items-center overflow-hidden rounded-lg border bg-white transition ${
              amountError
                ? "border-rose-400 focus-within:ring-2 focus-within:ring-rose-100"
                : "border-[#dfe5f5] focus-within:border-[#7794ff] focus-within:ring-2 focus-within:ring-[#7794ff]/10"
            }`}
          >
            <span className="px-2.5 text-[#233150]">{currency}</span>

            <input
              id="transaction-amount"
              value={amount}
              onChange={(e) => {
                setAmountDraft(e.target.value);
                setAmountCurrency(currency);

                if (Number(e.target.value) > 0) {
                  setAmountError("");
                }
              }}
              aria-invalid={Boolean(amountError)}
              aria-describedby={
                amountError ? "transaction-amount-error" : undefined
              }
              className="h-9.5 min-w-0 flex-1 bg-transparent px-2.5 font-normal text-[#233150] outline-none placeholder:text-[#8892aa]"
              type="number"
              min={0}
              step="any"
              inputMode="decimal"
              placeholder="Enter amount"
            />
          </div>

          <div>
            {amountError && (
              <p
                id="transaction-amount-error"
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-rose-100 bg-rose-50 px-2.5 py-2 text-xs font-medium leading-4 text-rose-700"
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-rose-100 text-[10px] font-bold text-rose-700">
                  !
                </span>
                {amountError}
              </p>
            )}
          </div>
        </label>

        <label className="grid min-w-0 gap-1.5 text-xs font-semibold text-[#1d2948]">
          Category
          <select
            value={currentCategory}
            onChange={(e) => {
              setCurrentCategory(e.target.value);
            }}
            className="h-9.5 min-w-0 rounded-lg border border-[#dfe5f5] bg-white px-2.5 font-normal text-[#233150] outline-none focus:border-[#7794ff]"
          >
            {categories.map((category) => (
              <option key={category.name}>{category.name}</option>
            ))}
          </select>
        </label>

        <fieldset className="grid min-w-0 gap-1.5 border-0 p-0 text-xs font-semibold text-[#1d2948]">
          <legend className="mb-1.5 p-0">Type</legend>
          <div className="flex h-9.5 overflow-hidden rounded-lg border border-[#dfe5f5]">
            <button
              type="button"
              onClick={() => setCurrentType("Income")}
              className={`flex-1 px-1.5 text-[11px] font-medium ${
                currentType === "Income"
                  ? "bg-green-600 text-white"
                  : "bg-white text-[#263452]"
              }`}
            >
              Income
            </button>

            <button
              onClick={() => setCurrentType("Expense")}
              className={`flex-1 rounded-lg px-1.5 text-[11px] font-medium ${
                currentType === "Expense"
                  ? "bg-red-600 text-white"
                  : "bg-white text-[#263452]"
              }`}
              type="button"
            >
              Expense
            </button>
          </div>
        </fieldset>

        <label className="grid min-w-0 gap-1.5 text-xs font-semibold text-[#1d2948]">
          Date
          <input
            className="h-9.5 min-w-0 rounded-lg border border-[#dfe5f5] bg-white px-2.5 font-normal text-[#233150] outline-none focus:border-[#7794ff]"
            type="text"
            readOnly
            value={formDate}
          />
        </label>

        <button
          className="col-span-full inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-linear-to-r from-[#3c65f5] to-[#3158ed] px-4.5 text-[13px] font-semibold text-white shadow-[0_5px_12px_rgba(54,91,232,0.19)] sm:w-max"
          type="submit"
        >
          <Icon name="plus" size={18} />
          {editingTransaction ? "Update Transaction" : "Add Transaction"}
        </button>
      </form>
    </section>
  );
}
