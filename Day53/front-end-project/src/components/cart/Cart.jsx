import {
  FaArrowLeft,
  FaShoppingBag,
  FaThermometerEmpty,
  FaTrash,
} from "react-icons/fa";
import { MdShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartContent from "./CartContent";
import CartEmpty from "./CartEmpty";
import { formatPrice } from "../../utils/formatPrice";

const Cart = () => {
  const { cart = [] } = useSelector((state) => state.carts);

  const totalPrice = cart.reduce((total, current) => {
    return total + Number(current?.specialPrice) * Number(current?.quantity);
  }, 0);

  if (!cart || cart.length === 0) {
    return <CartEmpty />;
  }

  return (
    <div className="lg:px-14 sm:px-8 px-4 py-10">
      <div className="flex flex-col items-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 text-center py-10">
          <MdShoppingCart size={40} className="inline-block mr-2" />
          Your Cart
        </h1>
        <p className="text-gray-600 text-lg">
          All your selected items are listed below
        </p>
      </div>
      <div className="w-full">
        <div className="grid md:grid-cols-5 grid-cols-4 gap-4 pb-2 font-semibold items-center border-b">
          <div className="md:col-span-2 justify-self-start text-lg text-slate-800">
            Product
          </div>
          <div className="justify-self-center text-lg text-slate-800">
            Price
          </div>
          <div className="justify-self-center text-lg text-slate-800">
            Quantity
          </div>
          <div className="justify-self-center text-lg text-slate-800">
            Total
          </div>
        </div>
      </div>
      {cart &&
        cart.length > 0 &&
        cart.map((item) => <CartContent key={item.id} item={item} />)}
      <div className="border-t-[1.5px] border-slate-200 py-4 flex sm:flex-row sm:px-0 px-2 flex-col sm:justify-end items-end gap-4">
        <div className="flex flex-col sm:items-end items-start text-sm gap-1">
          <span className="text-slate-800 text-lg font-bold">Subtotal</span>
          <span className="text-slate-800 text-lg font-bold">
            {formatPrice(Number(totalPrice))}
          </span>
          <span className="text-slate-400 text-md font-medium">
            Taxes and shipping calculated at checkout
          </span>
        </div>
      </div>
      <div className="flex justify-between mt-10">
        <Link
          to="/products"
          className="hover:underline flex items-center gap-2"
        >
          <FaArrowLeft className="inline-block" />
          Continue Shopping
        </Link>
        <Link to="/checkout">
          <span className="bg-green-500 hover:bg-green-600 transition-colors text-white px-6 py-3 rounded-lg">
            <MdShoppingCart className="inline-block mr-2" size={20} />
            Checkout
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
