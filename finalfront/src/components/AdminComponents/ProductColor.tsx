'use client';

import React, { useState } from 'react';
import { createApiData, getApi, editApuDataById, deleteApi } from '@/http/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import CustomDialog from '../Dialog';
import { QUERY_KEYS_PRODUCTS } from '@/http/queryKeys';
import LoadingApiData from '../Loading/Isloading';
import { toast } from 'sonner';

const AdminProductColor = () => {
  const queryClient = useQueryClient();
  const [openDialog, setOpenDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', code: '' });

  const { data: productColorData, isLoading } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsColors],
    queryFn: () => getApi('api/mainproducts/colors'),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: '', code: '' });
    setEditId(null);
    setIsEditing(false);
  };

  const createColorMutation = useMutation({
    mutationKey: [QUERY_KEYS_PRODUCTS.createProductColor],
    mutationFn: (data: any) =>
      createApiData('admin/mainproducts/color/create', data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsColors],
      });
      setOpenDialog(false);
      resetForm();
      toast.success('Color created successfully');
    },
    onError: () => toast.error('Failed to create color'),
  });

  const updateColorMutation = useMutation({
    mutationKey: ['updateProductColor'],
    mutationFn: (data: any) =>
      editApuDataById('admin/mainproducts/color/update', data._id, {
        name: data.name,
        code: data.code,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsColors],
      });
      setOpenDialog(false);
      resetForm();
      toast.success('Color updated successfully');
    },
    onError: () => toast.error('Failed to update color'),
  });

  const deleteColorMutation = useMutation({
    mutationKey: ['deleteProductColor'],
    mutationFn: (id: string) => deleteApi('admin/mainproducts/color', id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsColors],
      });
      toast.success('Color deleted successfully');
    },
    onError: () => toast.error('Failed to delete color'),
  });

  const handleEdit = (color: any) => {
    setForm({ name: color.name, code: color.code });
    setEditId(color._id);
    setIsEditing(true);
    setOpenDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this color?')) {
      deleteColorMutation.mutate(id);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim()) {
      toast.error('Fill all fields');
      return;
    }

    if (isEditing && editId) {
      updateColorMutation.mutate({ ...form, _id: editId });
    } else {
      createColorMutation.mutate(form);
    }
  };

  if (isLoading) {
    return (
      <div className="flex w-full items-center justify-center">
        <LoadingApiData />
      </div>
    );
  }

  return (
    <div className="w-full px-6 py-10 bg-[#fdfaf6] rounded-md ml-40">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-[#5c4033]">
          Product Colors
        </h1>
        <button
          onClick={() => {
            setOpenDialog(true);
            resetForm();
          }}
          className="bg-[#8b5e3c] hover:bg-[#a47148] text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow"
        >
          <Plus size={18} />
          Add Color
        </button>
      </div>

      <div className="overflow-x-auto shadow rounded-lg border border-[#e4d5c7]">
        <table className="min-w-full divide-y divide-[#e4d5c7] text-[#5c4033]">
          <thead className="bg-[#e9e2d0]">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Color
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#e4d5c7]">
            {productColorData?.data?.map((data: any) => (
              <tr key={data._id}>
                <td className="px-6 py-4">{data?.name}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-5 h-5 rounded-full border border-[#a58c6f]"
                      style={{ backgroundColor: data?.code }}
                      title={data?.code}
                    ></div>
                    <span>{data?.code}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleEdit(data)}
                    className="text-[#8b5e3c] hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(data._id)}
                    className="ml-4 text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CustomDialog
        open={openDialog}
        setOpen={(val) => {
          setOpenDialog(val);
          if (!val) resetForm();
        }}
        header={isEditing ? 'Edit Product Color' : 'Add New Product Color'}
      >
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium text-[#5c4033]">
              Color Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={handleChange}
              name="name"
              placeholder="e.g. White"
              className="border border-[#d6c3b8] bg-white text-[#5c4033] rounded-md p-2 w-full"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium text-[#5c4033]">
              Color Code
            </label>
            <input
              type="text"
              name="code"
              onChange={handleChange}
              value={form.code}
              placeholder="e.g. #ffffff"
              className="border border-[#d6c3b8] bg-white text-[#5c4033] rounded-md p-2 w-full"
            />
          </div>
          <div className="mt-6 flex justify-end">
            <button
              disabled={
                createColorMutation.isPending || updateColorMutation.isPending
              }
              className="bg-[#8b5e3c] hover:bg-[#a47148] text-white px-5 py-2 rounded-lg disabled:opacity-50"
            >
              {isEditing
                ? updateColorMutation.isPending
                  ? 'Updating...'
                  : 'Update Color'
                : createColorMutation.isPending
                  ? 'Creating...'
                  : 'Add Color'}
            </button>
          </div>
        </form>
      </CustomDialog>
    </div>
  );
};

export default AdminProductColor;
