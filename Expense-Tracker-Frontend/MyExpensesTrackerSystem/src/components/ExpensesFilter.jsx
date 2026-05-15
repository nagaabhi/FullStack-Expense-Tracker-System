import axios from "axios";
import { useContext, useRef } from "react";
import toast from "react-hot-toast";
import ExpensesContext from "./ExpensesContext";

function ExpensesFilter() {
  const { setExpenses } = useContext(ExpensesContext);

  const expenseCategory = useRef();
  const expensePaymentMethod = useRef();
  const expensesStatus = useRef();
  const filterExpensesByCategory = () => {
    const expenseCategoryValue = expenseCategory.current.value;
    axios.get(`http://localhost:8080/api/expenses/expensesByPaymentMethod/${expenseCategoryValue}`).
      then((response) => {
        setExpenses(response.data.expensesDTOList);
        toast.success(`Total Expenses found for the category : ${expenseCategoryValue} are : ${1}`);

      }).catch((err) => {
        const errMessage = err.response.data.message;
        toast.error(errMessage);
      })
  }

  const filterByExpensePaymentMethod = () => {
    const expensePaymentMethodValue = expensePaymentMethod.current.value;
    axios.get(`http://localhost:8080/api/expenses/expensesByPaymentMethod/${expensePaymentMethodValue}`).
      then((response) => {
        setExpenses(response.data.expensesDTOList);
        toast.success(`Total Expenses found for the category : ${expensePaymentMethodValue} are : ${response.data.expensesDTOList.length}`);

      }).catch((err) => {
        const errMessage = err.response.data.message;
        toast.error(errMessage);
      })
  }

  const filterByExpensesStatus = () => {
    const expensesStatusValue = expensesStatus.current.value;
    axios.get(`http://localhost:8080/api/expenses/expensesByStatus/${expensesStatusValue}`).
      then((response) => {
        setExpenses(response.data.expensesDTOList);
        toast.success(`Total Expenses found for the category : ${expensesStatusValue} are : ${response.data.expensesDTOList.length}`);

      }).catch((err) => {
        const errMessage = err.response.data.message;
        toast.error(errMessage);
      })
  }


  return (<>
    <div className="w-full px-4 py-6">

      <div
        className="max-w-6xl mx-auto
               bg-white/80 backdrop-blur-md
               shadow-xl rounded-3xl
               border border-gray-200
               p-5 md:p-6
               hover:shadow-blue-200
               transition duration-500"
      >


        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Category Filter */}
          <div className="flex flex-col gap-2">

            <label className="text-gray-700 font-semibold">
              Category
            </label>

            <select
              ref={expenseCategory}
              onChange={filterExpensesByCategory}
              className="w-full p-4 rounded-2xl
                     border border-gray-300
                     bg-gray-50
                     text-gray-700
                     focus:outline-none
                     focus:ring-2
                     focus:ring-blue-400
                     focus:border-blue-400
                     hover:shadow-md
                     transition duration-300
                     hover:scale-[1.01]"
            >

              <option>All Categories</option>
              <option>Food</option>
              <option>Travel</option>
              <option>Entertainment</option>
              <option>Bills</option>
              <option>Health</option>
              <option>Shopping</option>

            </select>

          </div>

          {/* Payment Method Filter */}
          <div className="flex flex-col gap-2">

            <label className="text-gray-700 font-semibold">
              Payment Method
            </label>

            <select
              ref={expensePaymentMethod}
              onChange={filterByExpensePaymentMethod}
              className="w-full p-4 rounded-2xl
                     border border-gray-300
                     bg-gray-50
                     text-gray-700
                     focus:outline-none
                     focus:ring-2
                     focus:ring-blue-400
                     focus:border-blue-400
                     hover:shadow-md
                     transition duration-300
                     hover:scale-[1.01]"
            >

              <option>All Payments</option>
              <option>UPI</option>
              <option>Cash</option>
              <option>Credit Card</option>
              <option>Debit Card</option>

            </select>

          </div>

          {/* Status Filter */}
          <div className="flex flex-col gap-2">

            <label className="text-gray-700 font-semibold">
              Expense Status
            </label>

            <select
              onChange={filterByExpensesStatus}
              ref={expensesStatus}
              className="w-full p-4 rounded-2xl
                     border border-gray-300
                     bg-gray-50
                     text-gray-700
                     focus:outline-none
                     focus:ring-2
                     focus:ring-blue-400
                     focus:border-blue-400
                     hover:shadow-md
                     transition duration-300
                     hover:scale-[1.01]"
            >

              <option>All Status</option>
              <option>PENDING</option>
              <option>PAID</option>

            </select>

          </div>

        </div>

      </div>

    </div>
  </>)
}
export default ExpensesFilter;