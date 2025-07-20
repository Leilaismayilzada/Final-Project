"use client";
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import ShopProductsCard from "../ShopProducts/ShopProductsCard";
import { GetProductsResponse } from "@/types";
import Pagination from "../Pagination";
import { List, Grid3X3 } from "lucide-react";
import ShopProductsCardList from "../ShopProducts";
import LoadingApiData from "../Loading/Isloading";

interface ShopContainerProps {
  filterColor?: string;
  filterSize?: string;
  filterCategory?: string;
  filterInStock?: boolean;
  filterMaxPrice?: number;
}

const ShopContainer = ({
  filterColor = "",
  filterSize = "",
  filterCategory = "",
  filterInStock = false,
  filterMaxPrice,
}: ShopContainerProps) => {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("az");
  const [view, setView] = useState<"grid" | "list">("grid");
  const limit = 9;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, sort]);

  useEffect(() => {
    setPage(1);
  }, [filterColor, filterSize, filterCategory, filterInStock, filterMaxPrice]);

  const { data, isLoading, isError, error } = useQuery<
    GetProductsResponse,
    Error,
    GetProductsResponse
  >({
    queryKey: [
      QUERY_KEYS_PRODUCTS.getProducts,
      page,
      sort,
      filterColor,
      filterSize,
      filterCategory,
      filterInStock,
      filterMaxPrice,
    ],
    queryFn: () =>
      getApi("/api/mainproducts", {
        page,
        limit,
        sort,
        color: filterColor,
        size: filterSize,
        category: filterCategory,
        inStock: filterInStock,
        maxPrice: filterMaxPrice,
      }),
    keepPreviousData: true,
  });

  if (isLoading)
    return (
      <p className="text-center">
        <LoadingApiData />
      </p>
    );
  if (isError)
    return (
      <p className="text-center text-red-500">
        Xəta: {error instanceof Error ? error.message : "Naməlum xəta"}
      </p>
    );

  const totalPages = data.total || 1;

  return (
    <>
      <div className="flex justify-between mb-4">
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="az">Alphabetically, A–Z</option>
          <option value="za">Alphabetically, Z–A</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => setView("grid")}
            className={`p-2 border rounded ${
              view === "grid" ? "bg-black text-white" : ""
            }`}
          >
            <Grid3X3 size={16} />
          </button>
          <button
            onClick={() => setView("list")}
            className={`p-2 border rounded ${
              view === "list" ? "bg-black text-white" : ""
            }`}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {data.data.map((p) => (
            <ShopProductsCard
              key={p._id}
              id={p._id}
              name={p.name}
              price={p.price}
              discountPrice={p.discountPrice}
              imageUrl={p.imageUrl}
              hoverImgUrl={p.hoverImgUrl}
              description={p.description}
              variants={p.variants}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {data.data.map((p) => (
            <ShopProductsCardList
              key={p._id}
              id={p._id}
              name={p.name}
              price={p.price}
              discountPrice={p.discountPrice}
              imageUrl={p.imageUrl}
              hoverImgUrl={p.hoverImgUrl}
              description={p.description}
              variants={p.variants}
            />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
};

export default ShopContainer;
