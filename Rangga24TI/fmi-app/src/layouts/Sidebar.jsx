import { MdDashboard, MdShoppingCart, MdPeople, MdNotes } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      id="sidebar"
      className="flex min-h-screen w-90 flex-col bg-white p-10 shadow-lg"
    >
      {/* Logo */}
      <div id="sidebar-logo" className="flex flex-col">
        <span
          id="logo-title"
          className="font-poppins text-[48px] text-gray-900"
        >
          Sedap
          <b id="logo-dot" className="text-hijau">
            .
          </b>
        </span>
        <span id="logo-subtitle" className="font-semibold text-gray-400">
          Modern Admin Dashboard
        </span>
      </div>

      {/* List Menu */}
      <div id="sidebar-menu" className="mt-10">
        <ul id="menu-list" className="space-y-3">
          <div>
            <Link
              id="menu-1"
              to="/"
              className="hover:text-hijau flex cursor-pointer items-center rounded-xl p-4 font-medium text-gray-600 hover:bg-green-200 hover:font-extrabold"
            >
              <MdDashboard className="mr-4 text-xl" />
              <span>Dashboard</span>
            </Link>
          </div>
          <li>
            <Link
              id="menu-2"
              to="/orders"
              className="hover:text-hijau flex cursor-pointer items-center rounded-xl p-4 font-medium text-gray-600 hover:bg-green-200 hover:font-extrabold"
            >
              <MdShoppingCart className="mr-4 text-xl" />
              <span>Orders</span>
            </Link>
          </li>
          <li>
            <Link
              id="menu-3"
              to="/customers"
              className="hover:text-hijau flex cursor-pointer items-center rounded-xl p-4 font-medium text-gray-600 hover:bg-green-200 hover:font-extrabold"
            >
              <MdPeople className="mr-4 text-xl" />
              <span>Customers</span>
            </Link>
          </li>
          <li>
            <Link
              id="menu-4"
              to="/products"
              className="hover:text-hijau flex cursor-pointer items-center rounded-xl p-4 font-medium text-gray-600 hover:bg-green-200 hover:font-extrabold"
            >
              <MdShoppingCart className="mr-4 text-xl" />
              <span>Products</span>
            </Link>
          </li>
          <li>
            <Link
              id="menu-5"
              to="/notes"
              className="hover:text-hijau flex cursor-pointer items-center rounded-xl p-4 font-medium text-gray-600 hover:bg-green-200 hover:font-extrabold"
            >
              <MdNotes className="mr-4 text-xl" />{" "}
              <span>Notes</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* Footer */}
      <div id="sidebar-footer" className="mt-auto">
        <div
          id="footer-card"
          className="bg-hijau px-4 py-2 rounded-md shadow-lg mb-10 flex items-center"
        >
          <div id="footer-text" className="text-white text-sm">
            <span>Please organize your menus through button below!</span>
            <div
              id="add-menu-button"
              className="flex justify-center items-center p-2 mt-3 bg-white rounded-md space-x-2"
            >
              <span id="footer-text" className="text-black text-sm">
                Add Menus
              </span>
            </div>
          </div>
          <img
            id="footer-avatar"
            className="w-15 rounded-full"
            src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
          />
        </div>
        <span id="footer-brand">Sedap Restaurant Admin Dashboard</span>
        <p id="footer-copyright">&copy; 2025 All Right Reserved</p>
      </div>
    </div>
  );
}
