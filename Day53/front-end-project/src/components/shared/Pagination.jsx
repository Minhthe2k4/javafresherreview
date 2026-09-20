import { Pagination } from "@mui/material";
import { useSearchParams } from "react-router-dom";

function pagination({ totalPages }) {
  // const [searchParams, setSearchParams] = useSearchParams();
  // const navigate = useNavigate();
  // const location = useLocation();

  // const params = new URLSearchParams(searchParams);

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = searchParams.get("pageNumber") 
    ? Number(searchParams.get("pageNumber")) 
    : 1;

  const handlePageChange = (event, page) => {
    const params = new URLSearchParams(searchParams);
    params.set("pageNumber", page);
    setSearchParams(params);
  };

  return (
    <div className="flex justify-center items-center">
      <Pagination 
        count={totalPages} 
        page={currentPage}
        color="primary" 
        onChange={handlePageChange} 
      />
    </div>
  );
}

export default pagination;
