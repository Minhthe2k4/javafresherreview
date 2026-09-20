import { useDispatch } from "react-redux";
import {
  increaseCartQuantity,
  decreaseCartQuantity,
} from "../../store/actions";
import toast from "react-hot-toast";

const SetQuantity = ({ item }) => {
  const dispatch = useDispatch();

  const increaseQuantity = (item) => {
    dispatch(increaseCartQuantity(item, toast));
  };

  const decreaseQuantity = (item) => {
    dispatch(decreaseCartQuantity(item));
  };
  return (
    <div>
      <button
        disabled={item?.quantity === 1}
        className="bg-green-500 text-white px-6 py-2 rounded-lg cursor-pointer mr-2"
        onClick={() => decreaseQuantity(item)}
      >
        -
      </button>
      <span>{item?.quantity}</span>
      <button
        className="bg-green-500 text-white px-6 py-2 rounded-lg cursor-pointer ml-2"
        onClick={() => increaseQuantity(item)}
      >
        +
      </button>
    </div>
  );
};

export default SetQuantity;
