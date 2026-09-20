import { FaExclamationTriangle } from "react-icons/fa";
import ProductCard from "../shared/ProductCard";
import { useSelector, useDispatch } from "react-redux";
import Filter from "./Filter";
import useProductFilter from "../../hooks/useProductFilter";
import Loader from "../shared/Loader";
import Pagination from "../shared/Pagination";

function Products() {
  // http://localhost:xxxx?keyword=abc&categoryId=1&sortBy=price&sortOrder=asc

  // 1. Make sure url is updated with filter values
  // 2. Use this filter values for getting data from backend

  // const products = [
  //     {
  //   id: 652,
  //   productName: "Iphone Xs max",
  //   image: "https://placehold.co/600x400",
  //   description: "Experience the latest in mobile technology with advanced cameras, powerful processing, and an all-day battery.",
  //   quantity: 1,
  //   price: 1450.0,
  //   discount: 10.0,
  //   specialPrice: 1305.0,
  // },
  // {
  //   id: 654,
  //   productName: "MacBook Air M2s",
  //   image: "https://placehold.co/600x400",
  //   description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
  //   quantity: 0,
  //   price: 2550.0,
  //   discount: 20.0,
  //   specialPrice: 2040.0,
  // }
  // ]

  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const { products, categories, pagination } = useSelector(
    (state) => state.products,
  );

  useProductFilter();

  return (
    <div className="lg:px-14 sm:px-8 py-14 2xl:w-[90%] 2xl:mx-auto">
      <Filter
        categories={categories}
      />
      {isLoading ? (
        <Loader text={"Loading products..."} />
      ) : errorMessage ? (
        <div className="flex items-center justify-center gap-2 text-center min-h-screen">
          <FaExclamationTriangle className="text-red-500 text-2xl" />
          <span className="text-slate-800 text-lg font-medium">
            {errorMessage}
          </span>
        </div>
      ) : (
        <div className="min-h-175">
          <div className="pb-6 pt-14 grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-y-6 gap-x-6">
            {products &&
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>

          {/* Pagination */}
          <Pagination totalPages={pagination?.totalPages || 1} />
        </div>
      )}
    </div>
  );
}

export default Products;
