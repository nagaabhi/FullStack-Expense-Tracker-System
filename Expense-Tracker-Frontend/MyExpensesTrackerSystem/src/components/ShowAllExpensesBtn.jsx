import { Link } from "react-router-dom";

function ShowAllExpensesBtn() {
  return (<>
    <Link to="/expenses/AllExpenses"> <button
      className="
    px-6 py-3
    bg-blue-500
    text-white
    font-semibold
    rounded-xl
    shadow-md
    transition-all duration-300
    hover:bg-blue-600
    hover:scale-105
    hover:shadow-xl
    active:scale-95
    w-full sm:w-auto
    flex items-center justify-center gap-2
    ml-auto mr-auto m-10
    cursor-pointer
  "
    >
      📊 Show All Expenses
    </button></Link>

  </>)
}

export default ShowAllExpensesBtn;