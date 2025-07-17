"use client";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import React, { useState } from "react";
import { createApiData, getApi } from "@/http/api";
import CustomDialog from "../Dialog";

const AdminProductColor = () => {
  const [openSizeAddModal, setOpenSizeAddModal] = useState(false);
  const queryClient = useQueryClient();

  const { data: productSizeData, isLoading: productSizeIsLoading } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
    queryFn: () => getApi("api/mainproducts/colors"),
  });

  const [form, setForm] = useState({ name: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const { mutate, isPending } = useMutation({
    mutationKey: [QUERY_KEYS_PRODUCTS.createProductSize],
    mutationFn: (data) => createApiData("api/products/size/create", data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
      });
      setOpenSizeAddModal(false);
    },
    onSettled: () => {
      setForm({ name: "" });
    },
  });

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Product Sizes
        </h2>
        <button
          onClick={() => setOpenSizeAddModal(true)}
          className="bg-indigo-700 hover:bg-indigo-800 flex items-center gap-2 text-white px-4 py-2 rounded-xl transition"
        >
          <Plus size={16} />
          Add Size
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {productSizeData?.data?.map((data: any, index: number) => (
              <tr key={index}>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-200">
                  {data?.name}
                </td>
                <td className="px-6 py-4 text-sm font-medium">
                  <a
                    href="#"
                    className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    Edit
                  </a>
                  <a
                    href="#"
                    className="ml-4 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Delete
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Size Dialog */}
      <CustomDialog
        open={openSizeAddModal}
        setOpen={setOpenSizeAddModal}
        header="Add new Product Size"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutate(form);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            value={form.name}
            onChange={handleChange}
            name="name"
            placeholder="Size name"
            className="w-full p-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            required
          />
          <div className="flex justify-end">
            <button
              disabled={isPending}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-4 py-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "Loading..." : "Add Size"}
            </button>
          </div>
        </form>
      </CustomDialog>
    </div>
  );
};

export default AdminProductColor;
