import { useContext } from "react";
import Icon from "./Icon";
import ExpenseContext from "../Context/ExpenseContext";

export default function Settings() {
  const { currency, setCurrency, exchangeRates, ratesLoading } =
    useContext(ExpenseContext);

  return (
    <section className="min-w-0 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#18264a]">Settings</h1>
        <p className="mt-1 text-sm text-[#7b87a2]">
          Manage your Expense tracker preferences.
        </p>
      </div>

      <div className="rounded-[14px] border border-[#e8ecf7] bg-white p-4 shadow-[0_4px_12px_rgba(54,74,137,0.055)]">
        <div className="flex items-center gap-2.5">
          <Icon name="wallet" size={21} className="text-[#3863f2]" />
          <h2 className="text-base font-bold text-[#18264a]">
            Currency Settings
          </h2>
        </div>

        <p className="mt-2 text-sm text-[#7b87a2]">
          Choose your preferred currency for displaying transactions.
        </p>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-semibold text-[#263452]">
            Select Currency
          </label>

          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="h-10 w-full rounded-lg border border-[#dfe5f5] bg-white px-3 text-sm text-[#233150] outline-none focus:border-[#7794ff] sm:max-w-xs"
          >
            <option value="PKR">PKR - Pakistani Rupee</option>
            <option value="USD">USD - US Dollar</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="SAR">SAR - Saudi Riyal</option>
          </select>
        </div>
      </div>
    <div className="mt-3 text-sm text-[#5c6884]">
  {ratesLoading ? (
    <p>Loading exchange rates...</p>
  ) : (
    <p>
      1 PKR = {exchangeRates[currency]} {currency}
    </p>
  )}
</div>
    </section>
    
  );
}
