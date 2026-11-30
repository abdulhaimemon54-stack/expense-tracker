import { useContext, useEffect } from 'react'
import Icon from './Icon'
import ExpenseContext from '../Context/ExpenseContext'



const tones = {
  balance: {
    card: 'from-[#e7fbf3] to-[#effcf8]',
    icon: 'bg-[#baf4da] text-[#00996d]',
    trend: 'bg-[#d0f7e7] text-[#07875d]',
  },
  income: {
    card: 'from-[#e8f2ff] to-[#f1f5ff]',
    icon: 'bg-[#bceff0] text-[#088a85]',
    trend: 'bg-[#d0f7e7] text-[#07875d]',
  },
  expenses: {
    card: 'from-[#ffedf1] to-[#fff2f4]',
    icon: 'bg-[#ffc2cc] text-[#d82c43]',
    trend: 'bg-[#ffe0e4] text-[#db4050]',
  },
}



export default function SummaryCards() {
const {transactions ,  currency, exchangeRates, ratesLoading} = useContext(ExpenseContext)
const addingTransaction = transactions.filter((transaction) => {
  return transaction.type === 'Income';
});

const totalIncome = addingTransaction.reduce((total, transaction) => {
  return total + Number(transaction.amount);
}, 0);


const expenseTransaction = transactions.filter((transaction) => {
  return transaction.type === 'Expense'
});

const totalExpense = expenseTransaction.reduce((total, transaction) => {
  return total + Number(transaction.amount);
}, 0);

const totalBalance = totalIncome - totalExpense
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

const summaries = [
{
    label: 'Total Balance',
    amount: formatCurrency(totalBalance),
    trend: '+12%',
    icon: 'wallet',
    tone: 'balance'
  },
  {
    label: 'Total Income',
    amount: formatCurrency(totalIncome),
    trend: '+8%',
    icon: 'download',
    tone: 'income'
  },
  {
    label: 'Total Expenses',
    amount: formatCurrency(totalExpense),
    trend: '+5%',
    icon: 'upload',
    tone: 'expenses'
  },
]
return (
    <section className="mb-3 grid grid-cols-1 gap-2.25 sm:mb-4.5 sm:grid-cols-3 sm:gap-3.5" aria-label="Financial summary">
      {summaries.map(({ label, amount, trend, icon, tone }) => (
        <article className={`flex min-h-18 min-w-0 items-center gap-2.5 rounded-[13px] border border-[#dee6fa]/75 bg-linear-to-r p-2.5 shadow-sm sm:min-h-23 sm:gap-3.25 sm:p-3.75 ${tones[tone].card}`} key={label}>
          <span className={`grid size-11 shrink-0 place-items-center rounded-full sm:size-13 ${tones[tone].icon}`}>
            <Icon name={icon} size={25} />
          </span>
          <div className="grid min-w-0 gap-0.5 text-[#192647]">
            <span className="whitespace-nowrap text-xs sm:text-[13px]">{label}</span>
            <strong className="whitespace-nowrap text-xl font-bold tracking-[-0.5px] sm:text-[clamp(17px,1.9vw,23px)]">{amount}</strong>
          </div>
          <span className={`ml-auto whitespace-nowrap rounded-lg px-1.75 py-1 text-[10px] font-bold sm:text-[11px] ${tones[tone].trend}`}>↗ {trend}</span>
        </article>
      ))}
    </section>
  )
}
