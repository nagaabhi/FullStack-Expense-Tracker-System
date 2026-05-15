import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import ExpensesContext from "./ExpensesContext";
import { useContext } from "react";

function AddExpenses() {

  const { expensesCategory, setExpenses } = useContext(ExpensesContext);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const onSubmit = (data) => {

    const expenseCategoryId = Number(data.expenseCategory);
    const expenseCategory = expensesCategory.find((expenseCategory) => {
      return expenseCategory.id === expenseCategoryId;
    })

    if (expenseCategory) {
      console.log(expenseCategory);
    }


    console.log(data);
    axios.post(`http://localhost:8080/api/expenses/addNewExpenses/${expenseCategoryId}`, data).
      then((response) => {
        setExpenses(prev => [...prev, response.data]);
        toast.success(`Expense added to the category : ${expenseCategory.categoryName} successfully`)
        console.log(response);

      }).catch((err) => {
        const errMessage = err.response.data.message;
        toast.error(errMessage);
        console.log(err.message);


      })

  }
  return (<>
    <div className="min-h-screen bg-linear-to-brbg-gradient-to-br from-gray-100 to-gray-200 
                flex items-center justify-center p-4">
      <form
        className="space-y-7 bg-white/80 backdrop-blur-md 
             shadow-2xl rounded-3xl p-6 md:p-10
             border border-gray-200
             hover:shadow-blue-200 transition duration-500"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Heading */}
        <div className="text-center">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Add New Expense
          </h1>

          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Track your daily spending smartly
          </p>

        </div>

        {/* Title + Amount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Expense Title */}
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Expense Title
            </label>

            <input
              {...register("expenseTitle", {
                required: "Expense title is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 characters required"
                }
              })}
              type="text"
              placeholder="Enter expense title"
              className="w-full p-4 rounded-2xl border border-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   focus:scale-[1.01]
                   transition duration-300"
            />

            {errors.expenseTitle && (
              <p className="text-red-500 mt-2 text-sm font-medium">
                {errors.expenseTitle.message}
              </p>
            )}

          </div>

          {/* Amount */}
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Amount
            </label>

            <input
              {...register("expenseAmount", {
                required: "Amount is required",
                min: {
                  value: 1,
                  message: "Amount should be greater than 0"
                }
              })}
              type="number"
              placeholder="Enter amount"
              className="w-full p-4 rounded-2xl border border-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   focus:scale-[1.01]
                   transition duration-300"
            />

            {errors.expenseAmount && (
              <p className="text-red-500 mt-2 text-sm font-medium">
                {errors.expenseAmount.message}
              </p>
            )}

          </div>

        </div>

        {/* Category + Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Category */}
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Category
            </label>

            <select
              {...register("expenseCategory", {
                required: "Please select a category"
              })}
              className="w-full p-4 rounded-2xl border border-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   transition duration-300"
            >

              <option value="">Select Category</option>

              {
                expensesCategory.map((expensesCategory) => {
                  return (
                    <option
                      key={expensesCategory.id}
                      value=
                      {expensesCategory.id}
                    >
                      {expensesCategory.categoryName}
                    </option>
                  )
                })
              }

            </select>

            {errors.expenseCategory && (
              <p className="text-red-500 mt-2 text-sm font-medium">
                {errors.expenseCategory.message}
              </p>
            )}

          </div>

          {/* Date */}
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Expense Date
            </label>

            <input
              {...register("expenseDate", {
                required: "Expense date is required"
              })}
              type="date"
              className="w-full p-4 rounded-2xl border border-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   transition duration-300"
            />

            {errors.expenseDate && (
              <p className="text-red-500 mt-2 text-sm font-medium">
                {errors.expenseDate.message}
              </p>
            )}

          </div>

        </div>

        {/* Payment Method + Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Payment Method */}
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Payment Method
            </label>

            <select
              {...register("expensePaymentMethod", {
                required: "Select payment method"
              })}
              className="w-full p-4 rounded-2xl border border-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   transition duration-300"
            >

              <option value="">Select Payment Method</option>
              <option value="UPI">UPI</option>
              <option value="Cash">Cash</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>

            </select>

            {errors.expensePaymentMethod && (
              <p className="text-red-500 mt-2 text-sm font-medium">
                {errors.expensePaymentMethod.message}
              </p>
            )}

          </div>

          {/* Status */}
          <div>

            <label className="block text-gray-700 font-semibold mb-2">
              Expense Status
            </label>

            <select
              {...register("expenseStatus", {
                required: "Please select status"
              })}
              className="w-full p-4 rounded-2xl border border-gray-300
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   transition duration-300"
            >

              <option value="">Select Status</option>
              <option value="PAID">PAID</option>
              <option value="PENDING">PENDING</option>

            </select>

            {errors.expenseStatus && (
              <p className="text-red-500 mt-2 text-sm font-medium">
                {errors.expenseStatus.message}
              </p>
            )}

          </div>

        </div>

        {/* Created At */}
        <div>

          <label className="block text-gray-700 font-semibold mb-2">
            Created At
          </label>

          <input
            {...register("expenseCreatedAt", {
              required: "Created date is required"
            })}
            type="date"
            className="w-full p-4 rounded-2xl border border-gray-300
                 focus:outline-none focus:ring-2 focus:ring-blue-400
                 transition duration-300"
          />

          {errors.expenseCreatedAt && (
            <p className="text-red-500 mt-2 text-sm font-medium">
              {errors.expenseCreatedAt.message}
            </p>
          )}

        </div>

        {/* Description */}
        <div>

          <label className="block text-gray-700 font-semibold mb-2">
            Description
          </label>

          <textarea
            {...register("expenseDescription", {
              required: "Description is required",
              minLength: {
                value: 10,
                message: "Minimum 10 characters required"
              }
            })}
            rows="5"
            placeholder="Enter expense description..."
            className="w-full p-4 rounded-2xl border border-gray-300
                 focus:outline-none focus:ring-2 focus:ring-blue-400
                 transition duration-300 resize-none"
          ></textarea>

          {errors.expenseDescription && (
            <p className="text-red-500 mt-2 text-sm font-medium">
              {errors.expenseDescription.message}
            </p>
          )}

        </div>

        {/* Submit Button */}
        <div className="pt-2">

          <button
            className="w-full bg-linear-to-r from-blue-500 to-blue-600
                 hover:from-blue-600 hover:to-blue-700
                 text-white font-bold text-lg
                 py-4 rounded-2xl shadow-xl
                 hover:shadow-blue-300
                 transition duration-300
                 hover:scale-[1.02]
                 active:scale-95"
          >
            Add Expense
          </button>

        </div>

      </form >

    </div >


  </>)
}
export default AddExpenses;