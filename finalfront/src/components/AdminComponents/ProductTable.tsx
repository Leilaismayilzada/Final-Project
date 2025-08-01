'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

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
    { colorId: '', sizeId: '', stock: '', imageUrl: '', hoverImgUrl: '' },
  ]);

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    descriptionModel: Yup.string().required('Description is required'),
    imageUrl: Yup.string().url().required('Main image URL is required'),
    hoverImgUrl: Yup.string().url().required('Hover image URL is required'),
    price: Yup.number().min(0).required('Price is required'),
    discount: Yup.number().min(0).required('Discount price is required'),
    categoryId: Yup.string().required('Category is required'),
  });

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
      { colorId: '', sizeId: '', stock: '', imageUrl: '', hoverImgUrl: '' },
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
      queryClient.invalidateQueries([QUERY_KEYS_PRODUCTS.getProducts]);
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
      queryClient.invalidateQueries([QUERY_KEYS_PRODUCTS.getProducts]);
      toast.success('Product updated successfully');
      setOpenAddProduct(false);
    },
    onError: () => toast.error('Failed to update product'),
    onSettled: resetForm,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteApi('admin/mainproducts', id),
    onSuccess: () => {
      queryClient.invalidateQueries([QUERY_KEYS_PRODUCTS.getProducts]);
      toast.success('Product deleted successfully');
    },
    onError: () => toast.error('Failed to delete product'),
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteMutation.mutate(id);
    }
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
  if (isError) return <p className="text-red-500">{error.message}</p>;

  const paginatedData = data?.data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="relative p-6 bg-[#fdfaf6] min-h-screen ">
      <ToastContainer />
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-[#5c4033]">All Products</h2>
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

      <div className="overflow-x-auto border border-[#e4d5c7] rounded-xl shadow bg-white">
        <table className="min-w-full divide-y divide-[#e4d5c7] text-sm">
          <thead className="bg-[#f3eadc] text-[#5c4033] text-xs uppercase tracking-wider">
            <tr>
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Hover</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Discount</th>
              <th className="p-3 text-left">Stock</th>
              <th className="p-3 text-left">Variants</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eee1d5] text-[#5c4033]">
            {paginatedData?.map((product: any) => (
              <tr
                key={product._id}
                className="hover:bg-[#f9f4ef] transition-all duration-200"
              >
                <td className="p-2">
                  <img
                    src={product.imageUrl}
                    className="w-14 h-14 object-cover rounded border"
                  />
                </td>
                <td className="p-2">
                  <img
                    src={product.hoverImgUrl}
                    className="w-14 h-14 object-cover rounded border"
                  />
                </td>
                <td className="p-2 font-medium">{product.name}</td>
                <td className="p-2 text-sm">
                  {product.descriptionModel?.slice(0, 60)}...
                </td>
                <td className="p-2 text-green-600 font-semibold">
                  ${product.price}
                </td>
                <td className="p-2 text-red-500 font-semibold">
                  ${product.discountPrice}
                </td>
                <td className="p-2 text-center">
                  {product.variants.reduce(
                    (acc: number, v: any) => acc + Number(v.stock),
                    0,
                  )}
                </td>
                <td className="p-2 text-xs space-y-1">
                  {product.variants.map((v: any, i: number) => (
                    <div key={i} className="flex items-center gap-2">
                      <span
                        className="w-4 h-4 rounded-full border"
                        style={{ backgroundColor: v.color?.code }}
                      />
                      <span>{v.size?.name}</span>
                      <span className="text-gray-400">({v.stock})</span>
                    </div>
                  ))}
                </td>
                <td className="p-2 flex items-center gap-3">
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

      <div className="flex justify-center mt-6 gap-1">
        {Array.from({
          length: Math.ceil(data?.data?.length / itemsPerPage),
        }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 text-sm rounded shadow ${
              currentPage === i + 1
                ? 'bg-[#5c4033] text-white'
                : 'bg-[#f2e8dd] text-[#5c4033] hover:bg-[#e6ddd3]'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Custom Dialog with full Formik form */}
      <CustomDialog
        open={openAddProduct}
        setOpen={setOpenAddProduct}
        header={isEditing ? 'Edit Product' : 'Add New Product'}
        showTrigger={false}
      >
        <Formik
          initialValues={form}
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={(values) => {
            isEditing ? editMutation.mutate(values) : mutate(values);
          }}
        >
          {() => (
            <Form className="space-y-6 max-h-[80vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'title',
                  'descriptionModel',
                  'imageUrl',
                  'hoverImgUrl',
                  'price',
                  'discount',
                ].map((name) => (
                  <div key={name} className="flex flex-col">
                    <label
                      htmlFor={name}
                      className="text-sm font-medium text-[#5c4033] mb-1 capitalize"
                    >
                      {name.replace(/([A-Z])/g, ' $1')}
                    </label>
                    <Field
                      name={name}
                      type={
                        name === 'price' || name === 'discount'
                          ? 'number'
                          : 'text'
                      }
                      className="border border-[#d6c3b8] p-2 rounded-md"
                    />
                    <ErrorMessage
                      name={name}
                      component="div"
                      className="text-red-500 text-xs mt-1"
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
                <Field
                  as="select"
                  name="categoryId"
                  className="border border-[#d6c3b8] px-3 py-2 rounded-md"
                >
                  <option value="">Select Category</option>
                  {productCategoryData?.data?.map((cat: any) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="categoryId"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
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
            </Form>
          )}
        </Formik>
      </CustomDialog>
    </div>
  );
};

export default ProductTable;
