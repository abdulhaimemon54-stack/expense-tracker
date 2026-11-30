
import Categories from "./Components/Categories";
import MonthlyOverview from "./Components/MonthlyOverview";
import PageHeader from "./Components/PageHeader";
import RecentTransactions from "./Components/RecentTransactions";
import Sidebar from "./Components/Sidebar";
import SummaryCards from "./Components/SummaryCards";
import "./App.css";

import { ExpenseProvider } from "./Context/ExpenseContext";
import TransactionForm from "./Components/TransactionForm";
import { useState } from "react";
import Settings from "./Components/Setting";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <ExpenseProvider>
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 items-start gap-2.75 p-2.5 sm:gap-3.5 sm:p-3.5 lg:grid-cols-[194px_minmax(0,1fr)] lg:gap-4.5 2xl:grid-cols-[220px_minmax(0,1fr)] 2xl:gap-6 2xl:p-4.5">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />

        <main className="min-w-0 pb-4.5 pt-0.75 lg:pt-2">
          {activePage === "Dashboard" && (
            <>
              <PageHeader />
              <SummaryCards />

              <div className="grid min-w-0 grid-cols-1 items-start gap-2.75 xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-4">
                <TransactionForm />
                <MonthlyOverview />
                <RecentTransactions />
                <Categories />
              </div>
            </>
          )}

          {activePage === "Transactions" && (
            <>
              <PageHeader
                title="Transactions"
                description="Add, search, edit, and delete your transactions."
              />
              <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4">
                <TransactionForm />
                <RecentTransactions />
              </div>
            </>
          )}

          {activePage === "Reports" && (
            <>
              <PageHeader
                title="Reports"
                description="Review your income, expenses, and monthly balance."
              />
              <SummaryCards />
              <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4">
                <MonthlyOverview />
              </div>
            </>
          )}

          {activePage === "Settings" && <Settings />}
        </main>
      </div>
    </ExpenseProvider>
  );
}

export default App;
