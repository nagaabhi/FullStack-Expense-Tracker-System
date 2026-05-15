import { Trash2 } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import axios from 'axios'
import CategoryOperations from "./CategoryOperations";
import CategorySection from "./CategorySection";
import NoExpensesCategory from "./NoExpensesCategory";
import ExpensesContext from "./ExpensesContext";
function Categories() {

  const { expensesCategory, setExpensesCategory } = useContext(ExpensesContext);

  return (<>
    <div className="category-section  p-2">
      <div className="category-section-heading m-5">
        <CategoryOperations />
      </div>
      <div className="show-err-message">
        <NoExpensesCategory expensesCategory={expensesCategory} />
      </div>
      <div className="category-models">
        <div className="w-full  p-6 overflow-hidden">
          <div
            className="flex gap-5 overflow-x-auto pb-4
        scrollbar-thin scrollbar-thumb-gray-50"
          >
            {
              expensesCategory && expensesCategory.slice(0, 4).map((expenses, index) => {
                return (<>
                  <CategorySection expenses={expenses} index={index} />

                </>)
              })
            }

          </div>
        </div>
      </div>
    </div>
  </>)
}
export default Categories;