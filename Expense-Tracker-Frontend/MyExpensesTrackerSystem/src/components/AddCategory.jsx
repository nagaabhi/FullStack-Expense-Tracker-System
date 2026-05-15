import axios from 'axios';
import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from "react-hot-toast";
import ExpensesContext from './ExpensesContext';

function AddCategory() {

  const { setExpensesCategory } = useContext(ExpensesContext);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const errMessage = "*This filed is mandatory*";
  const onSubmit = (data) => {
    const newCategoryExpense = data;
    axios.post("http://localhost:8080/api/expensesCategory/createNewExpenseCategory", newCategoryExpense).then((response) => {
      setExpensesCategory(prev => [...prev, response.data]);
      console.log(response.data);
      toast.success("Category Added")
    }).catch((err) => {
      const message = err.response.data.message;
      toast.error(message);
      console.log(message);


    });
    reset();

  }


  return (<>
    <div className="w-full min-h-screen  flex items-center justify-center p-5">

      <div
        className="w-full max-w-lg bg-white rounded-3xl
        shadow-xl p-6 sm:p-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Add New Category
        </h1>
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Category Name
            </label>
            <input
              {...register("categoryName", { required: true })}
              type="text"
              placeholder="Enter category name"
              className="w-full border border-gray-300 rounded-xl
              px-4 py-3 outline-none
              focus:ring-2 focus:ring-blue-400
              transition duration-300"
            />
            {errors.categoryName && <p className='text-red-400 font-semibold'>{errMessage}</p>}

          </div>
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Category Description
            </label>
            <textarea
              {...register("categoryDescription", { required: true })}
              rows="4"
              placeholder="Enter category description"
              className="w-full border border-gray-300 rounded-xl
              px-4 py-3 outline-none resize-none
              focus:ring-2 focus:ring-blue-400
              transition duration-300"
            ></textarea>
            {errors.categoryDescription && <p className='text-red-400 font-semibold'>{errMessage}</p>}

          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-3">
              Select Category Color
            </label>
            <select
              {...register("categoryColor", { required: true })}
              className="w-full border border-gray-300 rounded-xl
    px-4 py-3 outline-none bg-white
    focus:ring-2 focus:ring-blue-400
    transition duration-300"
            >
              <option value="">Choose Light Color</option>
              <option value="bg-red-50">
                Light Red
              </option>

              <option value="bg-blue-50">
                Light Blue
              </option>

              <option value="bg-green-50">
                Light Green
              </option>

              <option value="bg-yellow-50">
                Light Yellow
              </option>

              <option value="bg-pink-50">
                Light Pink
              </option>

              <option value="bg-purple-50">
                Light Purple
              </option>

              <option value="bg-indigo-50">
                Light Indigo
              </option>

              <option value="bg-orange-50">
                Light Orange
              </option>

              <option value="bg-teal-50">
                Light Teal
              </option>

              <option value="bg-cyan-50">
                Light Cyan
              </option>

            </select>
            {errors.categoryColor && <p className='text-red-400 font-semibold'>{errMessage}</p>}

          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-2xl
            font-semibold text-lg shadow-md
            hover:bg-blue-600 hover:scale-[1.02]
            active:scale-95 transition duration-300"
          >
            Add Category
          </button>

        </form>

      </div>

    </div>
  </>)
}
export default AddCategory;