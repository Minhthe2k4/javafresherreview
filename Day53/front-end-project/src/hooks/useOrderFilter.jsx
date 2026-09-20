import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchAdminOrders } from "../store/actions";

const useOrderFilter = () => {
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();
  const lastQueryRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams();
    
    const currentPage = searchParams.get("pageNumber")
      ? Number(searchParams.get("pageNumber"))
      : 1;
    const pageSize = searchParams.get("pageSize") || 10;
    const sortBy = searchParams.get("sortBy") || "totalAmount";
    const sortOrder = searchParams.get("sortOrder") || "asc";

    params.set("pageNumber", String(Math.max(currentPage - 1, 0)));
    params.set("pageSize", pageSize);
    params.set("sortBy", sortBy);
    params.set("sortOrder", sortOrder);

    const queryString = params.toString();
    if (lastQueryRef.current === queryString) {
      return;
    }

    lastQueryRef.current = queryString;
    dispatch(fetchAdminOrders(queryString));
  }, [dispatch, searchParams]);
};

export default useOrderFilter;
