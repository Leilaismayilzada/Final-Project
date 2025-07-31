'use client';

import React, { useState } from 'react';
import { createApiData, getApi, editApuDataById, deleteApi } from '@/http/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import CustomDialog from '../Dialog';
import { QUERY_KEYS_PRODUCTS } from '@/http/queryKeys';
import LoadingApiData from '../Loading/Isloading';
import { toast } from 'sonner';

const AdminProductSize = () => {
  const queryClient = useQueryClient();
  const [openDialog, setOpenDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '' });

  const { data: productSizeData, isLoading } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
    queryFn: () => getApi('api/mainproducts/sizes'),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: '' });
    setEditId(null);
    setIsEditing(false);
  };

  const createSizeMutation = useMutation({
    mutationKey: [QUERY_KEYS_PRODUCTS.createProductSize],
    mutationFn: (data: any) =>
      createApiData('admin/mainproducts/size/create', data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
      });
      setOpenDialog(false);
      resetForm();
      toast.success('Size created successfully');
    },
    onError: () => toast.error('Failed to create size'),
  });

  const updateSizeMutation = useMutation({
    mutationKey: ['updateProductSize'],
    mutationFn: (data: any) =>
      editApuDataById('admin/mainproducts/size/update', data._id, {
        name: data.name,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
      });
      setOpenDialog(false);
      resetForm();
      toast.success('Size updated successfully');
    },
    onError: () => toast.error('Failed to update size'),
  });

  const deleteSizeMutation = useMutation({
    mutationKey: ['deleteProductSize'],
    mutationFn: (id: string) => deleteApi('admin/mainproducts/size', id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
      });
      toast.success('Size deleted successfully');
    },
    onError: () => toast.error('Failed to delete size'),
  });

  const handleEdit = (size: any) => {
    setForm({ name: size.name });
    setEditId(size._id);
    setIsEditing(true);
    setOpenDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this size?')) {
      deleteSizeMutation.mutate(id);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Please fill in the size name');
      return;
    }

    if (isEditing && editId) {
      updateSizeMutation.mutate({ ...form, _id: editId });
    } else {
      createSizeMutation.mutate(form);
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
    <div className="w-full px-6 py-10 bg-[#fdfaf6] rounded-md ml-30">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-[#5c4033]">Product Sizes</h1>
        <button
          onClick={() => {
            setOpenDialog(true);
            resetForm();
          }}
          className="bg-[#8b5e3c] hover:bg-[#a47148] text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow"
        >
          <Plus size={18} />
          Add Size
        </button>
      </div>

      <div className="overflow-x-auto shadow rounded-lg border border-[#e4d5c7]">
        <table className="min-w-full divide-y divide-[#e4d5c7] text-[#5c4033]">
          <thead className="bg-[#e9e2d0]">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Name
              </th>
              <th className="px-10 py-3 text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#e4d5c7]">
            {productSizeData?.data?.map((data: any) => (
              <tr key={data._id}>
                <td className="px-6 py-4">{data?.name}</td>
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
        header={isEditing ? 'Edit Product Size' : 'Add New Product Size'}
      >
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium text-[#5c4033]">
              Size Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={handleChange}
              name="name"
              placeholder="e.g. Large"
              className="border border-[#d6c3b8] bg-white text-[#5c4033] rounded-md p-2 w-full"
            />
          </div>
          <div className="mt-6 flex justify-end">
            <button
              disabled={
                createSizeMutation.isPending || updateSizeMutation.isPending
              }
              className="bg-[#8b5e3c] hover:bg-[#a47148] text-white px-5 py-2 rounded-lg disabled:opacity-50"
            >
              {isEditing
                ? updateSizeMutation.isPending
                  ? 'Updating...'
                  : 'Update Size'
                : createSizeMutation.isPending
                  ? 'Creating...'
                  : 'Add Size'}
            </button>
          </div>
        </form>
      </CustomDialog>
    </div>
  );
};

export default AdminProductSize;
