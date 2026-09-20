import { useSearchParams } from "react-router-dom";

const getPaginationModel = (searchParams) => {
  
    const rawPageNumber = searchParams.get("pageNumber");
    const rawPageSize = searchParams.get("pageSize");

    const pageNumber = rawPageNumber
        ? Number(rawPageNumber)
        : 1;

    const pageSize = rawPageSize
        ? Number(rawPageSize)
        : 10;

    return {
        page:
            Number.isInteger(pageNumber) && pageNumber >= 1
                ? pageNumber - 1
                : 0,

        pageSize: [5, 10, 25].includes(pageSize)
            ? pageSize
            : 10,

        sortBy: searchParams.get("sortBy") || "totalAmount",

        sortOrder: searchParams.get("sortOrder") || "asc",
    };
};

const useOrderPagination = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const paginationModel = getPaginationModel(searchParams);

    const handlePaginationChange = (nextPaginationModel) => {

    if (nextPaginationModel.page === 0 && paginationModel.page > 0) {
      return;
    }

    const nextSearchParams = new URLSearchParams(searchParams);

    nextSearchParams.set(
        "pageNumber",
        String(nextPaginationModel.page + 1)
    );

    nextSearchParams.set(
        "pageSize",
        String(nextPaginationModel.pageSize)
    );


    setSearchParams(nextSearchParams);
};

  const handleSortModelChange = (nextSortModel) => {
    const nextSort = nextSortModel[0];
    const nextSearchParams = new URLSearchParams(searchParams);

    nextSearchParams.set("pageNumber", "1");
    nextSearchParams.set("sortBy", nextSort?.field || "");
    nextSearchParams.set("sortOrder", nextSort?.sort || "");
    setSearchParams(nextSearchParams);
  };

  return {
    paginationModel,
    handlePaginationChange,
    handleSortModelChange,
  };
};

export default useOrderPagination;
