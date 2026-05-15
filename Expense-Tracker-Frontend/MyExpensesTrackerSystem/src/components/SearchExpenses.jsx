import axios from "axios";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import ExpensesContext from "./ExpensesContext";

function SearchExpenses() {
  const { setExpenses } = useContext(ExpensesContext);
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => {
    console.log(data);
    const searchExpense = data.searchExpenses;
    axios.get(`http://localhost:8080/api/expenses/searchExpenses/${searchExpense}`).
      then((response) => {
        setExpenses(response.data.expensesDTOList);
        toast.success(`Total Expenses Found for ${searchExpense} are : ${response.data.expensesDTOList.length}`)

      }).catch((err) => {
        const errMessage = err.response.data.message;
        console.log(err);

        toast.error(errMessage);
      })
  }
  return (<>
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="w-full flex items-center justify-center px-2 py-2">
        <div
          className="w-full max-w-5xl bg-white/20 backdrop-blur-md
          rounded-2xl p-3 md:p-4
             
               hover:shadow-blue-200
               transition duration-500"
        >
          <div className="flex flex-col sm:flex-row gap-4">

            {/* Search Input */}
            <div className="flex-3 relative">


              <input
                {...register("searchExpenses", { required: true })}
                type="text"
                placeholder="Search expenses..."
                className="w-full p-4 pl-5 pr-12 rounded-2xl
                     border border-gray-300
                     bg-gray-50
                     text-gray-700
                     placeholder:text-gray-400
                     focus:outline-none
                     focus:ring-2
                     focus:ring-blue-400
                     focus:border-blue-400
                     transition duration-300
                     focus:scale-[1.01]"
              />

              {/* Search Icon */}
              <div
                className="absolute top-1/2 right-4
                     -translate-y-1/2
                     text-gray-400"
              >
                🔍
              </div>

            </div>

            {/* Search Button */}
            <button
              className="bg-linear-to-r from-blue-500 to-blue-600
                   hover:from-blue-600 hover:to-blue-700
                   text-white font-semibold
                   px-8 py-4 rounded-2xl
                   shadow-lg hover:shadow-blue-300
                   transition duration-300
                   hover:scale-105
                   active:scale-95"
            >
              Search
            </button>

          </div>

        </div>

      </div></form>

  </>)
}
export default SearchExpenses;