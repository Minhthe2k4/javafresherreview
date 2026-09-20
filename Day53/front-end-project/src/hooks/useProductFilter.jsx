import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, fetchCategories } from "../store/actions";

const useProductFilter = () => {
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams();

    const sortOrder = searchParams.get("sortOrder") || "asc";
    const sortBy = searchParams.get("sortBy") || "price";
    const category = searchParams.get("category") || null;
    const keyword = searchParams.get("keyword") || null;
    const currentPage = searchParams.get("pageNumber")
      ? Number(searchParams.get("pageNumber"))
      : 1;

    params.set("pageNumber", currentPage - 1);
    params.set("sortBy", sortBy);
    params.set("sortOrder", sortOrder);

    if (category) {
      params.set("category", category);
    }

    if (keyword) {
      params.set("keyword", keyword);
    }

    const queryString = params.toString();

    dispatch(fetchProducts(queryString));
    dispatch(fetchCategories());
  }, [dispatch, searchParams]);
};

export default useProductFilter;
