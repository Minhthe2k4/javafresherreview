import HeroBanner from "./HeroBanner";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../shared/ProductCard";
import { fetchProducts } from "../../store/actions";
import { useEffect } from "react";
import Loader from "../shared/Loader";
import { FaExclamationTriangle } from "react-icons/fa";
const Home = () => {
  const { products } = useSelector((state) => state.products);

  const { isLoading, errorMessage } = useSelector((state) => state.errors);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="px-10">
      <div className="w-full py-6">
        <HeroBanner />
      </div>

      <h1 className="text-4xl font-bold text-center py-10">
        Featured products
        <br />
        <span className="text-[18px] font-normal text-black-500">
          These are the products that are featured on the homepage
        </span>
      </h1>

      {isLoading ? (
        <Loader text={"Loading products"} />
      ) : errorMessage ? (
        <div className="flex items-center justify-center gap-2 text-center min-h-screen">
          <FaExclamationTriangle className="text-red-500 text-2xl" />
          <span className="text-slate-800 text-lg font-medium">
            {errorMessage}
          </span>
        </div>
      ) : (
        <div className="pb-6 pt-14 grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-y-6 gap-x-6">
          {products &&
            products
              ?.slice(0, 8)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      )}
    </div>
  );
};

export default Home;
