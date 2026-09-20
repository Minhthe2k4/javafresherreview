import { FaTrash } from "react-icons/fa";
import SetQuantity from "./SetQuantity";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../../store/actions";
import toast from "react-hot-toast";
import { formatPrice } from "../../utils/formatPrice";

const CartContent = ({ item }) => {
  const dispatch = useDispatch();
  return (
    <div className="w-full">
      <div className="grid md:grid-cols-5 grid-cols-4 gap-4 pb-2 font-semibold items-center border-b">
        <div className="md:col-span-2 justify-self-start text-lg text-slate-800">
          <span className="text-lg">{item?.productName}</span>
          <img
            src={item?.image}
            alt={item?.productName}
            width={100}
            height={100}
            className="rounded-md"
          />
          <button
            className="text-white text-sm font-medium hover:text-red-600 transition-colors bg-red-500 px-4 py-2 rounded-lg mt-5"
            onClick={() => dispatch(removeFromCart(item, toast))}
          >
            <FaTrash className="inline-block mr-2" />
            Delete
          </button>
        </div>
        <div className="justify-self-center text-lg text-   slate-800">
          {formatPrice(Number(item?.specialPrice))}
        </div>
        <div className="justify-self-center text-lg text-slate-800">
          <SetQuantity item={item} />
        </div>
        <div className="justify-self-center text-lg text-slate-800">
          {formatPrice(Number(item?.specialPrice * item?.quantity))}
        </div>
      </div>
    </div>
  );
};

export default CartContent;
