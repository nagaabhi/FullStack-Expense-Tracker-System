import { useContext } from "react";
import ExpensesContext from "./ExpensesContext";

function NoExpensesCategory() {
  const { expensesCategory } = useContext(ExpensesContext);
  return (<>
    {expensesCategory.length === 0
      &&
      <h1 className="text-center bg-gray-200 p-2 rounded-2xl shadow shadow-gray-100 font-bold text-red-500">No Expenses Category Added Please add the category</h1>}
  </>)
}
export default NoExpensesCategory;