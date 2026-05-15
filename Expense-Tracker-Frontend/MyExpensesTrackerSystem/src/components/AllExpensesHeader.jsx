import { Link } from "react-router-dom";
import SearchExpenses from "./SearchExpenses";
import { useContext } from "react";
import ExpensesContext from "./ExpensesContext";

function AllExpensesHeader() {
  const { expenses, setExpenses } = useContext(ExpensesContext);
  return (<>
    <div className="w-full bg-gray-50  p-1 md:p-5">
      <div className="bg-white rounded-2xl shadow-md p-5 
                  flex flex-col sm:flex-row 
                  sm:items-center sm:justify-between gap-4 place-content-center place-items-center">
        <div>
          <h1 className="text-xl md:text-3xl font-bold text-gray-800">
            All Expenses
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Total Expenses Found :
            <span className="font-semibold text-blue-600 ml-2">
              {expenses.length}
            </span>
          </p>

        </div>
        <div>
          <SearchExpenses setExpenses={setExpenses} />
        </div>
        <Link to="/expenses/AddExpenses">   <button
          className="bg-blue-500 hover:bg-blue-600 
                 text-white font-medium 
                 px-6 py-3 rounded-xl 
                 shadow-md hover:shadow-lg 
                 transition duration-300 
                 hover:scale-105 active:scale-95"
        >
          + Add Expense
        </button></Link>


      </div>
    </div>

  </>)
}
export default AllExpensesHeader;