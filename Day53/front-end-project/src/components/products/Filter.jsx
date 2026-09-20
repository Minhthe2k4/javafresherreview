import { useEffect, useState } from "react";
import {
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Tooltip,
  Button,
} from "@mui/material";
import { FiArrowUp, FiRefreshCw, FiSearch, FiArrowDown } from "react-icons/fi";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

function Filter({ categories }) {
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const [searchParams, setSearchParams] = useSearchParams(); //read and update the url query params
  const params = new URLSearchParams(searchParams); //create a new URLSearchParams object which is used to read and update the url query params
  // => It is quite convenient compared to use useSearchParams() directly because it provides methods like get(), set(), delete(), etc.
  const location = useLocation(); //get the current url
  const navigate = useNavigate(); //navigate to a different url

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("asc");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const currentCategory = searchParams.get("category") || "all";
    const currentSort = searchParams.get("sortBy") || "asc";
    const currentSearch = searchParams.get("keyword") || "";

    setCategory(currentCategory);
    setSort(currentSort);
    setSearch(currentSearch);
  }, [searchParams]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (search) {
        params.set("keyword", search);
      } else {
        params.delete("keyword");
      }
      navigate(`${location.pathname}?${params.toString()}`);
    }, 700);

    return () => clearTimeout(handler);
  }, [searchParams, search, navigate, location]);

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;

    if (selectedCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", selectedCategory);
    }
    navigate(`${location.pathname}?${params.toString()}`);
    setCategory(e.target.value);
  };

  const toggleSortOrder = () => {
    setSort((prev) => {
      const newOrder = prev === "asc" ? "desc" : "asc";
      params.set("sortBy", newOrder);
      navigate(`${location.pathname}?${params.toString()}`);
      return newOrder;
    });
  };

  const handleClearFilter = () => {
    setCategory("all");
    setSort("asc");
    setSearch("");
    navigate(`${location.pathname}`);
  };

  return (
    <div className="flex lg:flex-row sm:flex-col gap-10">
      {/* Search bar */}
      <div className="relative flex items-center 2xl:w-[450px] lg:w-[350px] sm:w-full">
        <input
          type="text"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-300 rounded-md pl-5 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#1976d2]"
        />
        <FiSearch className="absolute right-3 text-slate-400" />
      </div>

      {/* Category filter */}
      <div className="flex sm:flex-row flex-col gap-4 items-center">
        <FormControl
          className="text-slate-800 border-slate-700"
          variant="outlined"
          size="small"
        >
          <InputLabel id="category">Category</InputLabel>
          <Select
            labelId="category"
            id="category"
            value={category}
            label="Category"
            onChange={handleCategoryChange}
          >
            <MenuItem value="all">All</MenuItem>
            {isLoading ? (
              <MenuItem value="loading">Loading...</MenuItem>
            ) : errorMessage ? (
              <MenuItem value="error">Error</MenuItem>
            ) : (
              categories.map((category) => (
                <MenuItem
                  key={category.categoryId}
                  value={category.categoryName}
                >
                  {category.categoryName}
                </MenuItem>
              ))
            )}
          </Select>
        </FormControl>
      </div>

      {/* Sort button && clear filter */}
      <Tooltip title="Sort by price: asc">
        <Button
          variant="contained"
          size="small"
          color="primary"
          onClick={toggleSortOrder}
        >
          Sort by
          {sort === "asc" ? <FiArrowUp size={20} /> : <FiArrowDown size={20} />}
        </Button>
      </Tooltip>

      <button
        onClick={handleClearFilter}
        className="flex items-center justify-center gap-2 bg-rose-900 text-white px-3 py-2 rounded-md transition hover:bg-rose-800 cursor-pointer"
      >
        <FiRefreshCw className="font-semibold" />
        <span className="font-semibold">Clear filter</span>
      </button>
    </div>
  );
}

export default Filter;
