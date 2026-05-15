import { useContext } from "react";
import AllExpensesHeader from "./AllExpensesHeader";
import ExpensesFilter from "./ExpensesFilter";
import ExpensesTable from "./ExpensesTable";
import ExpensesTableHead from "./ExpenseTableHead";
import TableHeadData from "./TableHeadData";
import ExpensesContext from "./ExpensesContext";

function AllExpensesData() {
  const { expenses, setExpenses } = useContext(ExpensesContext);
  return (<>
    <AllExpensesHeader />
    <ExpensesFilter />
    <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-linear-to-r from-blue-500 to-blue-600 text-white">
          <tr>
            <th className="px-6 py-4">Title</th>
            <th className="px-6 py-4">Amount</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Description</th>
            <th className="px-6 py-4">Payment</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Created At</th>
            <th className="px-6 py-4 text-center">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 hover:cursor-pointer">
          {
            expenses && expenses.map((expenses, index) => {
              return (<>
                <ExpensesTable expense={expenses} index={index} />

              </>)
            })
          }

        </tbody>

      </table>

    </div>


  </>)
}
export default AllExpensesData;