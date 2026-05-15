import { useContext } from "react";
import ExpensesContext from "./ExpensesContext";

function ExpensesTableHead() {
  const { expenses } = useContext(ExpensesContext);
  const totalExpensesValue = expenses.reduce((sum, price) => {
    return sum + Number(price.expenseAmount);
  }, 0);
  console.log(totalExpensesValue);


  return (<>
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
      <h1 className="text-2xl font-bold text-gray-800">
        Top <span className="text-red-600">10</span> Expenses
      </h1>

      <div className="bg-white shadow-md px-5 py-3 rounded-xl">
        <p className="text-sm text-gray-500">Total Expenses</p>
        <h2 className="text-2xl font-bold text-red-500">
          ₹ {totalExpensesValue}
        </h2>
      </div>
    </div>
  </>)
}
export default ExpensesTableHead;