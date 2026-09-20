import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import ProductViewModal from "./ProductViewModal";
import truncateText from "../../utils/truncateText";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/actions";
import toast from "react-hot-toast";
import { formatPrice } from "../../utils/formatPrice";


function ProductCard({ product }) {
  const {
    id,
    productName,
    description,
    price,
    quantity,
    image,
    specialPrice,
    discount,
    categoryName,
    about = false,
  } = product;

  const [openProductViewProduct, setOpenProductViewProduct] = useState(false);

  const buttonLoader = false;

  const [selectedViewProduct, setSelectedViewProduct] = useState("");

  const dispatch = useDispatch();

  const handleProductView = (product) => {
    if (!about) {
      setSelectedViewProduct(product);
      setOpenProductViewProduct(true);
    }
  };

  const addToCartHandler = (cartItems) => {
    //toast is used to show success or error messages from the library react-hot-toast
    dispatch(addToCart(cartItems, 1, toast));
  };

  const isAvailable = quantity && Number(quantity) > 0;

  return (
    <div className="p-2 border rounded-lg shadow-xl overflow-hidden transition-shadow duration-300">
      <div
        onClick={() => {
          handleProductView({
            id,
            productName,
            description,
            price,
            quantity,
            image,
            specialPrice,
            discount,
            categoryName,
          });
        }}
        className="w-full overflow-hidden aspect-3/2"
      >
        <img
          src={image || "https://placehold.co/600x400"}
          alt={productName}
          className="w-full h-full cursor-pointer transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-2">
        <h2 className="text-base font-semibold mb-1">{productName}</h2>
      </div>
      <div className="min-h-12 max-h-12 px-2">
        <p className="text-gray-600 text-xs line-clamp-2">
          {truncateText(description, 70)}
        </p>
      </div>
      <div className="min-h-12 max-h-12 px-2">
        <p className="text-gray-600 text-xs line-clamp-2">{categoryName}</p>
      </div>
      <div className="min-h-12 max-h-12 px-2">
        <p className="text-gray-600 text-xs line-clamp-2">
          Quantity: {quantity}
        </p>
      </div>
      {!about && (
        <div className="p-2 flex items-center justify-between gap-3">
          {specialPrice !== null && specialPrice !== undefined ? (
            <div className="flex flex-col">
              <span className="text-gray-500 line-through">
                {price !== null &&
                  price !== undefined &&
                  formatPrice(Number(price))}
              </span>
              <span className="text-lg font-bold text-red-500">
                {formatPrice(Number(specialPrice))}
              </span>
            </div>
          ) : (
            <div className="flex flex-col">
              {" "}
              <span className="text-gray-500">
                {price !== null &&
                  price !== undefined &&
                  formatPrice(Number(price))}
              </span>
            </div>
          )}
          {/* Use template literal */}
          {/* Syntax: `${isAvailable ? 'bg-blue-500' : 'bg-gray-400'}` */}

          <button
            className={`items-right text-white px-2 rounded-lg transition-colors duration-300 ml-auto ${
              isAvailable
                ? "bg-blue-500 hover:bg-blue-600 cursor-pointer"
                : "bg-gray-400 cursor-not-allowed opacity-60"
            }`}
            disabled={!isAvailable || buttonLoader}
            onClick={() =>
              addToCartHandler({
                id,
                productName,
                description,
                price,
                quantity,
                image,
                specialPrice,
                discount,
                categoryName,
              })
            }
          >
            <FaShoppingCart className="inline-block mr-2" />
            {isAvailable ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      )}

      <ProductViewModal
        open={openProductViewProduct}
        setOpen={setOpenProductViewProduct}
        product={selectedViewProduct}
        isAvailable={isAvailable}
        buttonLoader={buttonLoader}
      />
    </div>
  );
}

export default ProductCard;
