'use client';

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getApi, createApiData, editApuDataById, deleteApi } from '@/http/api';
import CustomDialog from '@/components/Dialog';
import LoadingApiData from '@/components/Loading/Isloading';
import { QUERY_KEYS_BRANDS } from '@/http/queryKeys';

type Brand = { _id: string; imageUrl: string };

export default function AdminBrands() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ imageUrl: '' });

  const {
    data: brands,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [QUERY_KEYS_BRANDS.getBrands],
    queryFn: () => getApi('/api/brands').then((r) => r.data as Brand[]),
  });
  const createBrand = useMutation({
    mutationFn: (b: Partial<Brand>) => createApiData('/admin/brands', b),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS_BRANDS.getBrands] });
      toast.success('Brand created');
      handleClose();
    },
  });

  const updateBrand = useMutation({
    mutationFn: (b: Brand) => editApuDataById('/admin/brands', b._id, b),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS_BRANDS.getBrands] });
      toast.success('Brand updated');
      handleClose();
    },
  });

  const deleteBrand = useMutation({
    mutationFn: (id: string) => deleteApi('/admin/brands', id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: [QUERY_KEYS_BRANDS.getBrands] }),
  });

  function handleClose() {
    setOpen(false);
    setEditingId(null);
    setForm({ imageUrl: '' });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.imageUrl.trim()) return toast.error('Image URL is required');
    editingId
      ? updateBrand.mutate({ ...form, _id: editingId })
      : createBrand.mutate(form);
  }

  /* ───────── UI ───────── */
  if (isLoading) return <LoadingApiData />;
  if (isError)
    return (
      <div className="p-6 text-center text-red-600 dark:text-red-400">
        Failed to load brands.
      </div>
    );

  return (
    <div className="w-full flex justify-center px-6 py-10 ml-50">
      <div className="w-full max-w-4xl flex flex-col items-center">
        {/* header */}
        <div className="w-full flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
            Brands
          </h1>
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 ml-20 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-4 py-2 rounded-md"
          >
            <Plus size={18} /> Add Brand
          </button>
        </div>

        {/* table */}
        <div className="w-full overflow-x-auto border rounded-lg shadow-sm dark:border-gray-700">
          <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-300">
            <thead className="bg-gray-100 dark:bg-gray-800 border-b dark:border-gray-700">
              <tr>
                <th className="px-6 py-3">Logo</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands?.map((b) => (
                <tr
                  key={b._id}
                  className="border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-3">
                    <div className="w-[150px] h-[60px] flex items-center justify-center mx-auto">
                      <img
                        src={b.imageUrl}
                        alt="Brand"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  </td>

                  <td className="px-6 py-3 space-x-4">
                    <button
                      onClick={() => {
                        setForm({ imageUrl: b.imageUrl });
                        setEditingId(b._id);
                        setOpen(true);
                      }}
                      className="text-indigo-500 hover:text-indigo-300"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() =>
                        confirm('Delete brand?') && deleteBrand.mutate(b._id)
                      }
                      className="text-red-500 hover:text-red-300"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* dialog */}
        <CustomDialog
          open={open}
          setOpen={setOpen}
          header={editingId ? 'Edit Brand' : 'Add Brand'}
        >
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <label className="block mb-1 font-medium text-gray-800 dark:text-gray-200">
                Image URL
              </label>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={(e) => setForm({ imageUrl: e.target.value })}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 rounded px-3 py-2"
                placeholder="https://example.com/logo.png"
              />
            </div>
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={createBrand.isPending || updateBrand.isPending}
                className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2 rounded-md disabled:opacity-50"
              >
                {editingId
                  ? updateBrand.isPending
                    ? 'Updating...'
                    : 'Update Brand'
                  : createBrand.isPending
                    ? 'Creating...'
                    : 'Add Brand'}
              </button>
            </div>
          </form>
        </CustomDialog>
      </div>
    </div>
  );
}
