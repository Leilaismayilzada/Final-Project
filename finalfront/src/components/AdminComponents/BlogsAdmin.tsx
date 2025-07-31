'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getApi, createApiData, editApuDataById, deleteApi } from '@/http/api';
import { Plus } from 'lucide-react';
import CustomDialog from '../Dialog';
import LoadingApiData from '../Loading/Isloading';
import { QUERY_KEYS_BLOGS } from '@/http/queryKeys';

const AdminBlogs = () => {
  const queryClient = useQueryClient();
  const [openDialog, setOpenDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    content: '',
    author: '',
    category: '',
    postDate: '',
    imageUrl: '',
  });

  const { data: blogData, isLoading } = useQuery({
    queryKey: [QUERY_KEYS_BLOGS.getBlogs],
    queryFn: () => getApi('api/blogs'),
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      title: '',
      content: '',
      author: '',
      category: '',
      postDate: '',
      imageUrl: '',
    });
    setEditId(null);
    setIsEditing(false);
  };

  const createBlogMutation = useMutation({
    mutationKey: [QUERY_KEYS_BLOGS.createBlogs],
    mutationFn: (data: any) => createApiData('admin/blogs', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_BLOGS.getBlogs] });
      setOpenDialog(false);
      resetForm();
      toast.success('Blog created successfully');
    },
    onError: () => toast.error('Failed to create Blog'),
  });

  const updateBlogMutation = useMutation({
    mutationKey: ['updateBlog'],
    mutationFn: (data: any) => editApuDataById('admin/blogs', data._id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_BLOGS.getBlogs] });
      setOpenDialog(false);
      resetForm();
      toast.success('Blog updated successfully');
    },
    onError: () => toast.error('Failed to update Blog'),
  });

  const deleteBlogMutation = useMutation({
    mutationKey: ['deleteBlog'],
    mutationFn: (id: string) => deleteApi('admin/blogs', id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_BLOGS.getBlogs] });
      toast.success('Blog deleted successfully');
    },
    onError: () => toast.error('Failed to delete Blog'),
  });

  const handleEdit = (blog: any) => {
    setForm({
      title: blog.title,
      content: blog.content,
      author: blog.author,
      category: blog.category,
      postDate: blog.postDate?.slice(0, 10) ?? '',
      imageUrl: blog.imageUrl,
    });
    setEditId(blog._id);
    setIsEditing(true);
    setOpenDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      deleteBlogMutation.mutate(id);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isEmpty = Object.values(form).some((val) => !val.trim());
    if (isEmpty) return toast.error('Fill all fields');

    if (isEditing && editId) {
      updateBlogMutation.mutate({ ...form, _id: editId });
    } else {
      createBlogMutation.mutate(form);
    }
  };

  if (isLoading)
    return (
      <div className="flex justify-center">
        <LoadingApiData />
      </div>
    );

  return (
    <div className="w-full max-w-5xl mx-auto py-10 px-6 bg-[#fdfaf6] text-[#5c4033]">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Blogs Management</h1>
        <button
          onClick={() => {
            resetForm();
            setOpenDialog(true);
          }}
          className="bg-[#8b5e3c] hover:bg-[#a47148] text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow"
        >
          <Plus size={18} /> Add Blog
        </button>
      </div>

      <div className="overflow-x-auto border border-[#e4d5c7] rounded-lg shadow-md">
        <table className="min-w-full text-sm">
          <thead className="bg-[#e9e2d0]">
            <tr>
              {[
                'Image',
                'Title',
                'Category',
                'Author',
                'Post Date',
                'Content',
                'Actions',
              ].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#e4d5c7]">
            {blogData?.map((blog: any) => (
              <tr key={blog._id}>
                <td className="px-4 py-3">
                  {blog.imageUrl ? (
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-14 h-14 object-cover rounded border"
                    />
                  ) : (
                    '—'
                  )}
                </td>
                <td className="px-4 py-3 font-medium">{blog.title}</td>
                <td className="px-4 py-3">{blog.category}</td>
                <td className="px-4 py-3">{blog.author}</td>
                <td className="px-4 py-3">
                  {new Date(blog.postDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 truncate max-w-[200px]">
                  {blog.content}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="text-[#8b5e3c] hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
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
        header={isEditing ? 'Edit Blog' : 'Add New Blog'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            ['title', 'Blog Title'],
            ['content', 'Content'],
            ['author', 'Author'],
            ['category', 'Category'],
            ['postDate', 'Post Date', 'date'],
            ['imageUrl', 'Image URL'],
          ].map(([name, label, type = 'text']) => (
            <div key={name}>
              <label className="block text-sm mb-1 font-medium">{label}</label>
              {name === 'content' ? (
                <textarea
                  name={name}
                  value={(form as any)[name]}
                  onChange={handleChange}
                  className="border border-[#d6c3b8] rounded-md p-2 w-full"
                />
              ) : (
                <input
                  type={type}
                  name={name}
                  value={(form as any)[name]}
                  onChange={handleChange}
                  className="border border-[#d6c3b8] rounded-md p-2 w-full"
                />
              )}
            </div>
          ))}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={
                createBlogMutation.isPending || updateBlogMutation.isPending
              }
              className="bg-[#8b5e3c] hover:bg-[#a47148] text-white px-6 py-2 rounded-lg"
            >
              {isEditing
                ? updateBlogMutation.isPending
                  ? 'Updating...'
                  : 'Update Blog'
                : createBlogMutation.isPending
                  ? 'Creating...'
                  : 'Add Blog'}
            </button>
          </div>
        </form>
      </CustomDialog>
    </div>
  );
};

export default AdminBlogs;
