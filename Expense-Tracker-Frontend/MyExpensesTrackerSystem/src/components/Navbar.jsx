import { Menu, UserCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
function Navbar() {
  return (<>
    <nav className="w-full sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">
        <div>
          <Link to="/">  <h1
            className="text-2xl sm:text-3xl font-extrabold
            bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500
            bg-clip-text text-transparent
            animate-pulse cursor-pointer
            hover:scale-105 transition duration-300"
          >
            YoursExpenseTracker
          </h1></Link>

        </div>
        <ul className="hidden lg:flex items-center gap-10 text-[15px] font-medium text-gray-700">

          <Link to="/">
            <li className="relative group cursor-pointer hover:text-blue-500 transition duration-300">
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </Link>

          <Link to="/expenses/about">
            <li className="relative group cursor-pointer hover:text-blue-500 transition duration-300">
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </Link>



       

          <li className="relative group cursor-pointer hover:text-blue-500 transition duration-300">
            Reviews
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>

          <li className="relative group cursor-pointer hover:text-blue-500 transition duration-300">
            Top Expense
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>

        </ul>


        <div className="hidden lg:flex items-center gap-5">


          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full
            bg-gray-100 hover:bg-gray-200
            cursor-pointer transition duration-300 hover:scale-105"
          >
            <UserCircle2 size={22} />
            <span className="font-medium">Profile</span>
          </div>

          <div
            className="w-14 h-7 bg-gray-300 rounded-full
            relative cursor-pointer transition duration-300"
          >
            <div
              className="absolute top-1 left-1 w-5 h-5 bg-white
              rounded-full shadow-md transition duration-300"
            ></div>

          </div>

        </div>

        <button className="lg:hidden text-gray-700">

          <Menu size={30} />

        </button>

      </div>

    </nav>
  </>)
}
export default Navbar;