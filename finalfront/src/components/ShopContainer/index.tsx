"use client";

import React from "react";
import ShopProductsCard from "../ShopProducts/ShopProductsCard";
import { getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import { useQuery } from "@tanstack/react-query";

const ShopContainer = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
    queryFn: async () => getApi("api/mainproducts"),
  });

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">Error: {error?.message}</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {data?.data?.map((product: any, index: number) => (
        <ShopProductsCard
          key={index}
          name={product.name}
          discountPrice={product.discountPrice}
          hoverImgUrl={product.hoverImgUrl}
          imageUrl={product.imageUrl}
          price={product.price}
          category={product?.categoryId?.name}
          color={product?.colorId?.name}
          size={product?.sizeId?.name}
          description={product.description}
        />
      ))}
    </div>
  );
};

export default ShopContainer;

// "use client";

// import React, { useState } from "react";
// import { createApiData, getApi } from "@/http/api";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Plus } from "lucide-react";
// import CustomDialog from "../Dialog";
// import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
// import LoadingApiData from "../Loading/Isloading";

// const AdminProductsCategoriesTable = () => {
//   const queryClient = useQueryClient();

//   const [openAddCategoryModal, setOpenaddCategoryModal] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     code: "",
//   });

//   const {
//     data: productSizeData,
//     isLoading,
//     isError,
//     error,
//   } = useQuery({
//     queryKey: [QUERY_KEYS_PRODUCTS.getProductsCategories],
//     queryFn: async () => getApi("api/mainproducts/category"),
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const { mutate, isPending } = useMutation({
//     mutationKey: [QUERY_KEYS_PRODUCTS.createProductCategory],
//     mutationFn: (data: any) =>
//       createApiData("api/mainproducts/category/create", data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({
//         queryKey: [QUERY_KEYS_PRODUCTS.getProductsCategories],
//       });
//       setOpenaddCategoryModal(false);
//     },
//     onError: () => {
//       alert("Something went wrong");
//     },
//     onSettled: () => {
//       setForm({ name: "", code: "" });
//     },
//   });

//   const handleDelete = (id: string) => {
//     alert(`Delete clicked for id: ${id}`);
//   };

//   const handleEdit = (category: any) => {
//     alert(`Edit clicked for: ${category.name}`);
//   };

//   if (isLoading) {
//     return (
//       <div className="flex w-full items-center justify-center">
//         <LoadingApiData />
//       </div>
//     );
//   }

//   return (
//     <div className="p-8">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-semibold dark:text-white">
//           Product Categories
//         </h1>
//         <button
//           onClick={() => setOpenaddCategoryModal(true)}
//           className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow"
//         >
//           <Plus size={18} />
//           Add Category
//         </button>
//       </div>

//       <div className="overflow-x-auto shadow rounded-lg border border-gray-200 dark:border-gray-700">
//         <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
//           <thead className="bg-gray-100 dark:bg-gray-800">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase">
//                 Name
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase">
//                 Code
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
//             {productSizeData?.data?.map((data: any, index: number) => (
//               <tr key={index}>
//                 <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-200">
//                   {data?.name}
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-200">
//                   {data?.code}
//                 </td>
//                 <td className="px-6 py-4 text-sm">
//                   <button
//                     onClick={() => handleEdit(data)}
//                     className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(data.id)}
//                     className="ml-4 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <CustomDialog
//         open={openAddCategoryModal}
//         setOpen={setOpenaddCategoryModal}
//         header="Add New Product Category"
//       >
//         <form
//           onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
//             e.preventDefault();
//             if (!form.name.trim() || !form.code.trim()) {
//               return alert("Please fill in both name and code fields");
//             }
//             mutate(form);
//           }}
//         >
//           <div className="mb-4">
//             <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
//               Category Name
//             </label>
//             <input
//               type="text"
//               value={form.name}
//               onChange={handleChange}
//               name="name"
//               placeholder="e.g. Electronics"
//               className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
//               Category Code
//             </label>
//             <input
//               type="text"
//               name="code"
//               onChange={handleChange}
//               value={form.code}
//               placeholder="e.g. ELEC"
//               className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//           <div className="mt-6 flex justify-end">
//             <button
//               disabled={isPending}
//               className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
//             >
//               {isPending ? "Loading..." : "Add Category"}
//             </button>
//           </div>
//         </form>
//       </CustomDialog>
//     </div>
//   );
// };

// export default AdminProductsCategoriesTable;
