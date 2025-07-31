'use client';
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import CustomDialog from '../Dialog';
import LaoadingApiData from '../Loading/Isloading';
import ProductVariants from './ProductsVariant';

import { getApi, createApiData, deleteApi, editApuDataById } from '@/http/api';
import { QUERY_KEYS_PRODUCTS } from '@/http/queryKeys';

const ProductTable = () => {
  const queryClient = useQueryClient();
  const [openAddProduct, setOpenAddProduct] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState('');

  const [form, setForm] = useState({
    title: '',
    descriptionModel: '',
    imageUrl: '',
    hoverImgUrl: '',
    price: '',
    discount: '',
    categoryId: '',
    colorId: '',
    sizeId: '',
  });

  const [variants, setVariants] = useState([
    {
      colorId: '',
      sizeId: '',
      stock: '',
      imageUrl: '',
      hoverImgUrl: '',
    },
  ]);

  const resetForm = () => {
    setForm({
      title: '',
      descriptionModel: '',
      imageUrl: '',
      hoverImgUrl: '',
      price: '',
      discount: '',
      categoryId: '',
      colorId: '',
      sizeId: '',
    });
    setVariants([
      {
        colorId: '',
        sizeId: '',
        stock: '',
        imageUrl: '',
        hoverImgUrl: '',
      },
    ]);
    setIsEditing(false);
    setEditId('');
  };

  const { mutate, isPending } = useMutation({
    mutationFn: (data: any) =>
      createApiData('admin/mainproducts/create', {
        name: data.title,
        descriptionModel: data.descriptionModel,
        imageUrl: data.imageUrl,
        hoverImgUrl: data.hoverImgUrl,
        price: Number(data.price),
        discountPrice: Number(data.discount),
        categoryId: data.categoryId,
        variants: variants
          .filter((v) => v.colorId && v.sizeId && v.stock)
          .map((v) => ({
            colorId: v.colorId,
            sizeId: v.sizeId,
            stock: Number(v.stock),
            imageUrl: v.imageUrl,
            hoverImgUrl: v.hoverImgUrl,
          })),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
      });
      toast.success('Product created successfully');
      setOpenAddProduct(false);
    },
    onError: () => toast.error('Failed to create product'),
    onSettled: resetForm,
  });

  const editMutation = useMutation({
    mutationFn: (data: any) =>
      editApuDataById('admin/mainproducts/products', editId, {
        name: data.title,
        descriptionModel: data.descriptionModel,
        imageUrl: data.imageUrl,
        hoverImgUrl: data.hoverImgUrl,
        price: Number(data.price),
        discountPrice: Number(data.discount),
        categoryId: data.categoryId,
        variants: variants
          .filter((v) => v.colorId && v.sizeId && v.stock)
          .map((v) => ({
            colorId: v.colorId,
            sizeId: v.sizeId,
            stock: Number(v.stock),
            imageUrl: v.imageUrl,
            hoverImgUrl: v.hoverImgUrl,
          })),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
      });
      toast.success('Product updated successfully');
      setOpenAddProduct(false);
    },
    onError: () => toast.error('Failed to update product'),
    onSettled: resetForm,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteApi('admin/mainproducts', id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
      });
      toast.success('Product deleted successfully');
    },
    onError: () => toast.error('Failed to delete product'),
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error('Product title is required');
    isEditing ? editMutation.mutate(form) : mutate(form);
  };

  const handleEdit = (product: any) => {
    setForm({
      title: product.name,
      descriptionModel: product.descriptionModel,
      imageUrl: product.imageUrl,
      hoverImgUrl: product.hoverImgUrl,
      price: product.price,
      discount: product.discountPrice,
      categoryId: product.category?._id ?? '',
      colorId: '',
      sizeId: '',
    });
    setVariants(
      product.variants.map((v: any) => ({
        colorId: v.color?._id ?? '',
        sizeId: v.size?._id ?? '',
        stock: v.stock ?? '',
        imageUrl: v.imageUrl ?? '',
        hoverImgUrl: v.hoverImgUrl ?? '',
      })),
    );
    setEditId(product._id);
    setIsEditing(true);
    setOpenAddProduct(true);
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
    queryFn: () => getApi('api/mainproducts'),
  });

  const { data: productCategoryData } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsCategories],
    queryFn: () => getApi('api/mainproducts/category'),
  });

  const { data: productColorData } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsColors],
    queryFn: () => getApi('api/mainproducts/colors'),
  });

  const { data: productSizeData } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
    queryFn: () => getApi('api/mainproducts/sizes'),
  });

  if (isLoading) return <LaoadingApiData />;
  if (isError)
    return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <div className="relative p-4 bg-[#fdfaf6] min-h-screen">
      <ToastContainer />
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-[#5c4033]">Products</h2>
        <button
          onClick={() => {
            resetForm();
            setOpenAddProduct(true);
          }}
          className="flex items-center gap-2 bg-[#8b5e3c] text-white px-4 py-2 rounded-md hover:bg-[#a47148] transition"
        >
          <FaPlus /> Add Product
        </button>
      </div>

      <div className="overflow-x-auto border border-[#e4d5c7] rounded-xl shadow-sm bg-white">
        <table className="min-w-full divide-y divide-[#e4d5c7] text-sm">
          <thead className="bg-[#e9e2d0] text-[#5c4033]">
            <tr>
              {[
                'Image',
                'Hover Image',
                'Title',
                'Description',
                'Price',
                'Discount',
                'Stock',
                'Variants',
                'Actions',
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eee1d5] text-[#5c4033]">
            {data?.data?.map((product: any) => (
              <tr
                key={product._id}
                className="hover:bg-[#f5ede3] transition-all"
              >
                <td className="px-4 py-3">
                  <img
                    src={product.imageUrl}
                    className="w-14 h-14 object-cover rounded border"
                    alt="main"
                  />
                </td>
                <td className="px-4 py-3">
                  <img
                    src={product.hoverImgUrl}
                    className="w-14 h-14 object-cover rounded border"
                    alt="hover"
                  />
                </td>
                <td className="px-4 py-3 font-medium">{product.name}</td>
                <td className="px-4 py-3 text-sm">
                  {product.descriptionModel?.slice(0, 60)}...
                </td>
                <td className="px-4 py-3 text-green-600 font-semibold">
                  ${product.price}
                </td>
                <td className="px-4 py-3 text-red-500 font-semibold">
                  ${product.discountPrice}
                </td>
                <td className="px-4 py-3 text-center">
                  {product.variants.reduce(
                    (acc: number, v: any) => acc + Number(v.stock),
                    0,
                  )}
                </td>
                <td className="px-4 py-3 text-xs space-y-1">
                  {product.variants.map((v: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full border"
                        title={v.color?.name}
                        style={{ backgroundColor: v.color?.code }}
                      />
                      <span>{v.size?.name}</span>
                      <span className="text-gray-400">({v.stock})</span>
                    </div>
                  ))}
                </td>
                <td className="px-4 py-3 flex items-center gap-2">
                  <button title="Edit" onClick={() => handleEdit(product)}>
                    <FaEdit className="text-[#5c4033] hover:text-[#a47148]" />
                  </button>
                  <button
                    title="Delete"
                    onClick={() => handleDelete(product._id)}
                  >
                    <FaTrash className="text-red-600 hover:text-red-800" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CustomDialog
        open={openAddProduct}
        setOpen={setOpenAddProduct}
        header={isEditing ? 'Edit Product' : 'Add New Product'}
        showTrigger={false}
      >
        <form
          onSubmit={handleCreateProduct}
          className="space-y-6 max-h-[80vh] overflow-y-auto pr-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'title', label: 'Title' },
              { name: 'descriptionModel', label: 'Description' },
              { name: 'imageUrl', label: 'Main Image URL' },
              { name: 'hoverImgUrl', label: 'Hover Image URL' },
              { name: 'price', label: 'Price', type: 'number' },
              { name: 'discount', label: 'Discount Price', type: 'number' },
            ].map(({ name, label, type }) => (
              <div key={name} className="flex flex-col">
                <label
                  htmlFor={name}
                  className="text-sm font-medium mb-1 text-[#5c4033]"
                >
                  {label}
                </label>
                <input
                  type={type || 'text'}
                  name={name}
                  id={name}
                  placeholder={label}
                  value={(form as any)[name]}
                  onChange={handleChange}
                  className="border border-[#d6c3b8] p-2 rounded-md focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="categoryId"
              className="text-sm font-medium mb-1 text-[#5c4033]"
            >
              Category
            </label>
            <select
              name="categoryId"
              id="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              className="border border-[#d6c3b8] px-3 py-2 rounded-md"
            >
              <option value="">Select Category</option>
              {productCategoryData?.data?.map((cat: any) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <ProductVariants
            variants={variants}
            setVariants={setVariants}
            colors={productColorData?.data || []}
            sizes={productSizeData?.data || []}
          />

          <div className="mt-6 flex justify-end">
            <button
              disabled={isPending || editMutation.isPending}
              type="submit"
              className="bg-[#8b5e3c] text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50 hover:bg-[#a47148]"
            >
              {isEditing
                ? editMutation.isPending
                  ? 'Updating...'
                  : 'Update Product'
                : isPending
                  ? 'Creating...'
                  : 'Add Product'}
            </button>
          </div>
        </form>
      </CustomDialog>
    </div>
  );
};

export default ProductTable;
