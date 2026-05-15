import axios from "axios";
import { Trash2 } from "lucide-react";
import { useContext } from "react";
import toast from "react-hot-toast";
import ExpensesContext from "./ExpensesContext";
function CategorySection({ expenses, index }) {

  const { setExpensesCategory, expensesCategory } = useContext(ExpensesContext);


  const deleteExpensesCategoryById = (expenseCategoryId) => {
    axios.delete(`http://localhost:8080/api/expensesCategory/deleteCategoryExpenses/${expenseCategoryId}`)
      .then(() => {
        setExpensesCategory((expensesCategory) => expensesCategory.filter((expense) => expense.id !== expenseCategoryId));
        toast.success(`Category Expense Deleted with id : ${expenseCategoryId}`)

      }).catch((err) => {
        console.log(err);
      })

  }
  return (<>
    <div
      className={`min-w-95 max-w-95
           rounded-2xl shadow-md p-5
          relative hover:shadow-2xl hover:-translate-y-2
          transition-all duration-300 shrink-0 ${expenses.categoryColor}`} key={index}
    >
      <button
        onClick={() => deleteExpensesCategoryById(expenses.id)}
        className="absolute top-4 right-4 text-red-500
            hover:scale-125 transition duration-300 hover:cursor-pointer"
      >
        <Trash2 size={20} />
      </button>
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {expenses.categoryName}
      </h2>
      <p className="text-gray-600 font-medium text-sm leading-relaxed mb-5">
        {expenses.categoryDescription}
      </p>
      <button
        className="w-full bg-gray-700 text-white py-2.5 rounded-xl
            font-semibold hover:bg-gray-500 hover:cursor-pointer hover:scale-100
            active:scale-95 transition duration-300"
      >
        View Expenses
      </button>
    </div>
  </>)
}
export default CategorySection;