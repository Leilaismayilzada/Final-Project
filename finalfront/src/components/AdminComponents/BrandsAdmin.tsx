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

  if (isLoading) return <LoadingApiData />;
  if (isError)
    return (
      <div className="p-6 text-center text-red-600">Failed to load brands.</div>
    );

  return (
    <div className="w-full flex justify-center px-6 py-10 ml-40">
      <div className="w-full max-w-4xl flex flex-col items-center text-[#5c4033]">
        <div className="w-full flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#5c4033]">Brands</h1>
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-[#8b5e3c] hover:bg-[#a47148] text-white px-4 py-2 rounded-md shadow"
          >
            <Plus size={18} /> Add Brand
          </button>
        </div>

        <div className="w-full overflow-x-auto border border-[#e4d5c7] rounded-lg shadow-sm">
          <table className="min-w-full text-sm text-left text-[#5c4033]">
            <thead className="bg-[#e9e2d0] border-b border-[#e4d5c7]">
              <tr>
                <th className="px-6 py-3 font-semibold">Logo</th>
                <th className="px-6 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands?.map((b) => (
                <tr
                  key={b._id}
                  className="border-b border-[#eee1d3] hover:bg-[#faf4ec]"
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
                      className="text-[#8b5e3c] hover:text-[#a47148]"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() =>
                        confirm('Delete brand?') && deleteBrand.mutate(b._id)
                      }
                      className="text-red-600 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CustomDialog
          open={open}
          setOpen={setOpen}
          header={editingId ? 'Edit Brand' : 'Add Brand'}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-4 mt-4 text-[#5c4033]"
          >
            <div>
              <label className="block mb-1 font-medium">Image URL</label>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={(e) => setForm({ imageUrl: e.target.value })}
                className="w-full border border-[#d6c3b8] bg-white rounded px-3 py-2"
                placeholder="https://example.com/logo.png"
              />
            </div>
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={createBrand.isPending || updateBrand.isPending}
                className="bg-[#8b5e3c] hover:bg-[#a47148] text-white px-5 py-2 rounded-md disabled:opacity-50"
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
