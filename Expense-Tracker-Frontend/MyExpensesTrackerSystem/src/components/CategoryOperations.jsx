import { PlusCircle, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
function CategoryOperations() {
  return (<>
    <div className="category-heading-buttons-section grid 
    grid-cols-1 place-content-between place-items-center sm:grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
      <div className="heading">
        <h1 className="font-bold bg-green-100 w-fit p-2 rounded-2xl">CATEGORY <span className="text-red-600">SECTION</span></h1>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/categories/AllCategories">
          <button
            className="flex items-center gap-2 px-5 py-3
        bg-blue-500 text-white rounded-xl font-semibold
        shadow-md hover:bg-blue-600 hover:scale-105
        active:scale-95 transition duration-300"
          >
            <LayoutGrid size={20} />
            Show All

          </button></Link>

        <Link to="/categories/addNewCategory">
          <button
            className="flex items-center gap-2 px-5 py-3
        bg-green-500 text-white rounded-xl font-semibold
        shadow-md hover:bg-green-600 hover:scale-105
        active:scale-95 transition duration-300"
          >
            <PlusCircle size={20} />
            Add Category
          </button>
        </Link>


      </div>
    </div>
  </>)
}
export default CategoryOperations;