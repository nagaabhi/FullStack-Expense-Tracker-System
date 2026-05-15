import { useEffect, useState } from "react";
import ExpensesContext from "./ExpensesContext";
import axios from "axios";

function ExpensesProvider({ children }) {

  const [expensesCategory, setExpensesCategory] = useState([]);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/expensesCategory/getAllCategoryDetails')
      .then((response) => {
        setExpensesCategory(response.data.expensesCategoryList);
      }).catch((err) => {
        console.log(err.message);
      })

    axios.get("http://localhost:8080/api/expenses/getAllExpenses").
      then((response) => {
        setExpenses(response.data.expensesDTOList);
        console.log(expenses);
      }).catch((err) => {
        console.log(err.message);

      })
  }, []);

  return (<ExpensesContext.Provider
    value={
      {
        expensesCategory,
        setExpensesCategory,
        expenses,
        setExpenses
      }
    }>{children}
  </ExpensesContext.Provider>)

}

export default ExpensesProvider;