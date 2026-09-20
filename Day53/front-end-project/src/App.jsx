import "./App.css";
import Products from "./components/products/Products";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
import Navbar from "./components/shared/Navbar";
import About from "./components/About";
import Contact from "./components/Contact";
import { Toaster } from "react-hot-toast";
import Cart from "./components/cart/Cart";
import Login from "./components/auth/Login";
import PrivateRoute from "./components/PrivateRoute";
import Register from "./components/auth/Register";
import Checkout from "./components/checkout/Checkout";
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./components/admin/dashboard/Dashboard";
import AdminProducts from "./components/admin/products/AdminProducts";
import Category from "./components/admin/categories/Category";
import Sellers from "./components/admin/sellers/Sellers";
import Orders from "./components/admin/orders/Orders";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/" element = {<PrivateRoute publicPage />} >
          <Route path="/login" element={<Login />} /> {/* This route is only accessible if the user is not logged in. It is also called outlet */}
          <Route path="/register" element={<Register />} />
        </Route>

        <Route path="/" element = {<PrivateRoute adminOnly />} >
          <Route path="/admin" element={<AdminLayout />}>  {/* This route is only accessible if the user is not logged in. It is also called outlet */}
            <Route path="" element={<Dashboard />} />  {/* This route is only accessible if the user is not logged in. It is also called outlet */}
            <Route path="products" element={<AdminProducts />} />  {/* This route is only accessible if the user is not logged in. It is also called outlet */}
            <Route path="categories" element={<Category />} />  {/* This route is only accessible if the user is not logged in. It is also called outlet */}
            <Route path="sellers" element={<Sellers />} />  {/* This route is only accessible if the user is not logged in. It is also called outlet */}
            <Route path="orders" element={<Orders />} />  {/* This route is only accessible if the user is not logged in. It is also called outlet */}
          </Route>
        </Route>
          
        

        <Route path="/" element = {<PrivateRoute />} >
          <Route path="/checkout" element={<Checkout />} />
        </Route>


      </Routes>
      {/* Toaster is used to show success or error messages from the library react-hot-toast */}
      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
}

export default App;
