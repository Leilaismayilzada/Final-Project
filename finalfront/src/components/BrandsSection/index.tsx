"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getApi } from "@/http/api";
import { QUERY_KEYS_BRANDS } from "@/http/queryKeys";

const BrandsSection = () => {
  const {
    data: brands,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [QUERY_KEYS_BRANDS.getBrands],
    queryFn: () => getApi("/api/brands").then((res) => res?.data),
  });

  if (isLoading)
    return <div className="text-center py-10">Loading brands...</div>;
  if (isError)
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load brands.
      </div>
    );

  return (
    <section className="bg-white py-5">
      <div className="max-w-6xl mx-auto ">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 ">
          {brands?.map((brand: any) => (
            <div key={brand._id} className="flex items-center  h-[60px]">
              <img
                src={brand.imageUrl}
                alt={brand.name}
                className=" transition duration-300 hover:scale-80"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
