import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import AddCategory from "./components/AddCategory";
import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { Toaster, resolveValue } from 'react-hot-toast';
import axios from "axios";
import AllCategories from "./components/AllCategories";
import { Expand } from "lucide-react";
import ExpensesData from "./components/ExpensesData";
import AllExpensesData from "./components/AllExpensesData";
import AddExpenses from "./components/AddExpenses";
import AboutExpensesTrackerSystem from "./components/AboutExpensesTrackerSyste";
function App() {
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

  return (<>

    <Toaster
      position="top-right" toastOptions={{
        duration: 3000
      }}
      reverseOrder={false}

    />
    <Navbar />
    <Routes>
      <Route path="/" element={
        <>
          <Categories expensesCategory={expensesCategory} setExpensesCategory={setExpensesCategory} />
          <ExpensesData expenses={expenses} />
        </>
      }
      />
      <Route path="/categories/addNewCategory" element={<AddCategory setExpensesCategory={setExpensesCategory} />} />
      <Route path="/categories/AllCategories" element={<AllCategories expensesCategory={expensesCategory} setExpensesCategory={setExpensesCategory} />} />
      <Route path="/expenses/AllExpenses" element={<AllExpensesData expenses={expenses}
        setExpenses={setExpenses} />} />
      <Route path="/expenses/AddExpenses" element={<AddExpenses setExpenses={setExpenses} expensesCategory={expensesCategory} />} />
      <Route path="/expenses/about" element={<AboutExpensesTrackerSystem />} />
    </Routes>

  </>)
}
export default App;