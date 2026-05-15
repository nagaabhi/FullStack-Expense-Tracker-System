import { useContext } from "react";
import ExpensesContext from "./ExpensesContext";
import axios from "axios";
import toast from "react-hot-toast";

function ExpensesTable({ expense, index }) {
  const { setExpenses, expenses } = useContext(ExpensesContext);
  const deleteExpensesById = (expensesId) => {
    axios.delete(`http://localhost:8080/api/expenses/deleteExpenses/${expensesId}`).then((response) => {
      setExpenses((expenses) => expenses.filter((expenses) => {
        return expenses.id !== expensesId;
      }));
      toast.success(`Expense Deleted with the id : ${expensesId}`);
    }).catch((err) => {
      const errMessage = err.response.data.message;
      toast.error(errMessage);
    })
  }
  return (<>
    <tr className="hover:bg-blue-50 transition duration-300" key={index}>
      <td className="px-6 py-4 font-medium text-gray-800">
        {expense.expenseTitle}
      </td>
      <td className="px-6 py-4 text-red-500 font-semibold">
        ₹ {expense.expenseAmount}
      </td>
      <td className="px-6 py-4">
        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
          Food
        </span>
      </td>
      <td className="px-6 py-4">
        {expense.expenseDate}
      </td>
      <td className="px-6 py-4 text-gray-600">
        {expense.expenseDescription}
      </td>
      <td className="px-6 py-4">
        {expense.expensePaymentMethod}
      </td>
      <td className="px-6 py-4">
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
          {expense.expenseStatus}
        </span>
      </td>
      <td className="px-6 py-4 text-gray-500">
        {expense.expenseCreatedAt}
      </td>
      <td className="px-6 py-4">
        <div className="flex justify-center">
          <button
            onClick={() => deleteExpensesById(expense.id)} className="bg-red-100 hover:bg-red-500 hover:text-white 
                text-red-500 p-3 rounded-full transition duration-300 
                hover:scale-110 shadow-sm hover:cursor-pointer"
          >
            🗑️
          </button>

        </div>

      </td>

    </tr>
  </>)
}
export default ExpensesTable;