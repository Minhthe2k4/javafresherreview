import { Badge } from "@mui/material";
import { useState } from "react";
import { FaShoppingCart, FaSignInAlt, FaStore } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import UserMenu from "../UserMenu";

const Navbar = () => {
  const path = useLocation().pathname;

  const { user } = useSelector((state) => state.auth);

  const [navbar, setNavbar] = useState(false);

  const cartCount = useSelector((state) => state.carts.cartTotal);

  return (
    <div className="h-[70px] bg-gray-800 text-white z-50 flex items-center sticky top-0">
      <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center text-2xl font-bold z-50">
          <FaStore className="mr-2 text-3xl" />
          <span className="font-[Poppins]">E-shop</span>
        </Link>

        {/* Navigation Links */}
        <ul
          className={`flex sm:items-center sm:gap-10 gap-4 sm:static absolute left-0 w-full sm:w-auto bg-gray-800 transition-all duration-300 sm:flex-row flex-col px-4 sm:px-0 sm:py-0 py-6 sm:h-auto z-40 ${
            navbar
              ? "top-[70px] shadow-md sm:shadow-none"
              : "top-[-400px] sm:top-0"
          }`}
        >
          <li
            className={`hover:text-red-500 transition-colors ${path === "/" ? "text-red-500" : ""}`}
          >
            <Link to="/" className="font-bold block py-1 sm:py-0">
              Home
            </Link>
          </li>
          <li
            className={`hover:text-red-500 transition-colors ${path === "/about" ? "text-red-500" : ""}`}
          >
            <Link to="/about" className="font-bold block py-1 sm:py-0">
              About
            </Link>
          </li>
          <li
            className={`hover:text-red-500 transition-colors ${path === "/products" ? "text-red-500" : ""}`}
          >
            <Link to="/products" className="font-bold block py-1 sm:py-0">
              Products
            </Link>
          </li>
          <li
            className={`hover:text-red-500 transition-colors ${path === "/contacts" ? "text-red-500" : ""}`}
          >
            <Link to="/contacts" className="font-bold block py-1 sm:py-0">
              Contacts
            </Link>
          </li>
          <li className="sm:ml-10 py-1 sm:py-0">
            <Link to="/cart">
              <Badge
                color="primary"
                badgeContent={cartCount}
                showZero
                overlap="circular"
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
              >
                <FaShoppingCart className="text-3xl" />
              </Badge>
            </Link>
            </li>
            {(user && user.id) ? (
              <UserMenu user={user} />
            ) : (
              <li
            className={`sm:ml-6 mt-2 sm:mt-0 hover:bg-green-600 transition-colors bg-green-500 rounded-lg p-2 w-fit`}
              >
            <Link to="/login" className="flex items-center gap-2">
              <FaSignInAlt className="text-2xl" />
              <span className="text-lg font-bold">Login</span>
            </Link>
          </li>
            )}
         
        </ul>

        {/* Mobile Navigation Button */}
        <button
          onClick={() => setNavbar(!navbar)}
          className="sm:hidden flex items-center z-50 text-white"
        >
          {navbar ? (
            <RxCross2 className="text-3xl" />
          ) : (
            <IoIosMenu className="text-3xl" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
