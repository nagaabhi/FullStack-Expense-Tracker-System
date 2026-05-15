import axios from "axios";
import { useContext, useRef } from "react";
import ExpensesContext from "./ExpensesContext";


function FilterExpensesCategory() {

  const { setExpensesCategory } = useContext(ExpensesContext);

  const filterBy = useRef();
  const filterExpensesCategoryByColor = () => {
    const filterByValue = filterBy.current.value;
    console.log(filterByValue);

    axios.get(`http://localhost:8080/api/expensesCategory/filterExpensesCategory/${filterByValue}`).
      then((response) => {
        setExpensesCategory(response.data.expensesCategoryList);
        console.log(response.data.expensesCategoryList)
      }).catch((err) => {
        const errMessage = err.response.data.message;
        toast.error(errMessage);
      })


  }

  return (<>
    <div className="w-full">
      <label className="block text-gray-700 font-semibold mb-3">
        Select Category Color
      </label>
      <select
        ref={filterBy}
        onChange={filterExpensesCategoryByColor}
        className="w-full px-4 py-3 rounded-2xl
    border border-gray-300 bg-white
    shadow-sm outline-none
    font-medium text-gray-700
    focus:ring-2 focus:ring-blue-400
    hover:shadow-lg hover:scale-[1.01]
    transition-all duration-300 cursor-pointer"
      >

        <option value="">
          Choose Category Color
        </option>

        <option value="bg-red-200">
          🔴 Light Red
        </option>

        <option value="bg-blue-200">
          🔵 Light Blue
        </option>

        <option value="bg-green-200">
          🟢 Light Green
        </option>

        <option value="bg-yellow-200">
          🟡 Light Yellow
        </option>

        <option value="bg-pink-200">
          🌸 Light Pink
        </option>

        <option value="bg-purple-200">
          🟣 Light Purple
        </option>

        <option value="bg-indigo-200">
          🟦 Light Indigo
        </option>

        <option value="bg-orange-200">
          🟠 Light Orange
        </option>

        <option value="bg-teal-200">
          🟩 Light Teal
        </option>

        <option value="bg-cyan-200">
          💠 Light Cyan
        </option>

        <option value="bg-lime-200">
          🟢 Lime Green
        </option>

        <option value="bg-emerald-200">
          💚 Emerald
        </option>

        <option value="bg-rose-200">
          🌹 Rose
        </option>

        <option value="bg-sky-200">
          ☁️ Sky Blue
        </option>

        <option value="bg-amber-200">
          🌟 Amber
        </option>

        <option value="bg-fuchsia-200">
          💜 Fuchsia
        </option>

        <option value="bg-violet-200">
          🟪 Violet
        </option>

        <option value="bg-stone-200">
          🪨 Stone
        </option>

        <option value="bg-neutral-200">
          ⚪ Neutral
        </option>

        <option value="bg-zinc-200">
          🔘 Zinc
        </option>

        <option value="bg-slate-200">
          🌑 Slate
        </option>

      </select>

    </div>
  </>)
}
export default FilterExpensesCategory;