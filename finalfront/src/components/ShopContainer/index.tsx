"use client";

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import ShopProductsCard from "../ShopProducts/ShopProductsCard";
import { GetProductsResponse } from "@/types";
import Pagination from "../Pagination";

const fetchProducts = async (page: number, limit: number, sort: string) => {
  return getApi<GetProductsResponse>("api/mainproducts", {
    page,
    limit,
    sort,
  });
};

const ShopContainer = () => {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("az");
  const limit = 9;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, sort]);

  const { data, isLoading, isError, error } = useQuery<
    GetProductsResponse,
    Error,
    GetProductsResponse
  >({
    queryKey: [QUERY_KEYS_PRODUCTS.getProducts, page, sort],
    queryFn: () => fetchProducts(page, limit, sort),
    keepPreviousData: true,
  });

  if (isLoading) return <p className="text-center">Yüklənir...</p>;
  if (isError)
    return (
      <p className="text-center text-red-500">
        Xəta: {error instanceof Error ? error.message : "Naməlum xəta"}
      </p>
    );

  const totalPages = data.total || 1;

  return (
    <>
      {/* Sorting dropdown */}
      <div className="flex justify-end mb-4">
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
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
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

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
};

export default ShopContainer;
