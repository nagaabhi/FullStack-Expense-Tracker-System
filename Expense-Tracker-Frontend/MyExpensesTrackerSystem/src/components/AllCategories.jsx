import { Trash2 } from "lucide-react";
import CategorySection from "./CategorySection";
import SearchCategory from "./SearchCategory";
import FilterExpensesCategory from "./FilterExpensesCategory";
import NoExpensesCategory from "./NoExpensesCategory";
import { useContext } from "react";
import ExpensesContext from "./ExpensesContext";

function AllCategories() {

  const { expensesCategory, setExpensesCategory } = useContext(ExpensesContext);

  return (
    <>
      <SearchCategory setExpensesCategory={setExpensesCategory} />
      <div className="w-full min-h-screen bg-gray-50 p-6">
        <div className="mb-8 flex flex-row items-center justify-between">
          <div className="heading">
            <h1 className="text-2xl font-bold text-gray-800">
              All Categories
            </h1>
            <p className="text-gray-600 font-light mt-2">
              Manage and explore all your expense categories.
            </p>
          </div>
          <div className="filter-expenses-category">
            <FilterExpensesCategory setExpensesCategory={setExpensesCategory} />
          </div>
        </div>
        <NoExpensesCategory expensesCategory={expensesCategory} />
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-content-center place-items-center"
        >
          {
            expensesCategory.map((expenses, index) => {
              return (<>
                <CategorySection expenses={expenses} index={index} />
              </>)
            })
          }




        </div>

      </div>
    </>


  );
}

export default AllCategories;