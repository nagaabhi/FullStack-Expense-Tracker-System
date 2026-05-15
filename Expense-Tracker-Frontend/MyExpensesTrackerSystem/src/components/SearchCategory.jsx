import axios from 'axios';
import { Search } from 'lucide-react'
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import ExpensesContext from './ExpensesContext';

function SearchCategory() {
  const { setExpensesCategory } = useContext(ExpensesContext);
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => {

    const searchedCategory = data.searchCategory;
    console.log(searchedCategory);

    axios.get(`http://localhost:8080/api/expensesCategory/searchExpenseCategory/${searchedCategory}`).
      then((response) => {
        setExpensesCategory(response.data.expensesCategoryList);
      }).catch((err) => {
        const errMessage = err.response.data.message;
        toast.error(errMessage);
      })

  }
  return (<>
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="w-full flex items-center justify-center p-4">
        <div
          className="w-full max-w-3xl flex flex-col sm:flex-row
        items-center gap-4"
        >
          <div className="relative w-full">
            <input
              {...register("searchCategory", { required: true })}
              type="text"
              placeholder="Search expenses, categories..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl
            border border-gray-300 bg-white
            shadow-sm outline-none
            focus:ring-2 focus:ring-blue-400
            transition duration-300"
            />
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

          </div>


          <button
            className="w-full sm:w-auto flex items-center justify-center gap-2
          bg-blue-500 text-white px-6 py-3 rounded-2xl
          font-semibold shadow-md
          hover:bg-blue-600 hover:scale-105
          active:scale-95 transition-all"

          >

            <Search size={18} />
            Search

          </button>

        </div>

      </div>

    </form>


  </>
  )
}
export default SearchCategory;