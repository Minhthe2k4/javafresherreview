import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const CartEmpty = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[50vh] gap-10">
      <h1 className="text-4xl font-bold text-gray-900 text-center flex flex-col items-center gap-4">
        <FaShoppingCart size={100} className="inline-block mr-2" />
        Cart is Empty
      </h1>
      <div className="text-gray-600 text-lg">
        Please click{" "}
        <Link to="/products" className="hover:underline text-blue-500">
          Shop now
        </Link>{" "}
        to add items to your cart
      </div>
    </div>
  );
};

export default CartEmpty;
