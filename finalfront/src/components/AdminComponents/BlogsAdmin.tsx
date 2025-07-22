"use client";

import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApi, createApiData, editApuDataById, deleteApi } from "@/http/api";
import { Plus } from "lucide-react";
import CustomDialog from "../Dialog";
import LoadingApiData from "../Loading/Isloading";
import { QUERY_KEYS_BLOGS } from "@/http/queryKeys";

const AdminBlogs = () => {
  const queryClient = useQueryClient();
  const [openDialog, setOpenDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
    category: "",
    postDate: "",
    imageUrl: "",
  });

  // Data almaq
  const { data: blogData, isLoading } = useQuery({
    queryKey: [QUERY_KEYS_BLOGS.getBlogs],
    queryFn: () => getApi(`/blogs`),
  });

  // Form inputu dəyişəndə çağrılır
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Formu sıfırlamaq üçün
  const resetForm = () => {
    setForm({
      title: "",
      content: "",
      author: "",
      category: "",
      postDate: "",
      imageUrl: "",
    });
    setEditId(null);
    setIsEditing(false);
  };

  // Yeni blog yaratmaq üçün mutation
  const createBlogMutation = useMutation({
    mutationKey: [QUERY_KEYS_BLOGS.createBlogs],
    mutationFn: (data: any) => createApiData(`/blogs`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_BLOGS.getBlogs] });
      setOpenDialog(false);
      resetForm();
      toast.success("Blog created successfully");
    },
    onError: () => toast.error("Failed to create Blog"),
  });

  // Blogu yeniləmək üçün mutation
  const updateBlogMutation = useMutation({
    mutationKey: ["updateBlog"],
    mutationFn: (data: any) =>
      editApuDataById(`/blogs/${data._id}`, data, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_BLOGS.getBlogs] });
      setOpenDialog(false);
      resetForm();
      toast.success("Blog updated successfully");
    },
    onError: () => toast.error("Failed to update Blog"),
  });

  // Blogu silmək üçün mutation
  const deleteBlogMutation = useMutation({
    mutationKey: ["deleteBlog"],
    mutationFn: (id: string) => deleteApi(`/blogs`, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_BLOGS.getBlogs] });
      toast.success("Blog deleted successfully");
    },
    onError: () => toast.error("Failed to delete Blog"),
  });

  // Edit düyməsi basanda formu doldurmaq üçün
  const handleEdit = (blog: any) => {
    setForm({
      title: blog.title,
      content: blog.content,
      author: blog.author,
      category: blog.category,
      postDate: blog.postDate?.slice(0, 10) ?? "",
      imageUrl: blog.imageUrl,
    });
    setEditId(blog._id);
    setIsEditing(true);
    setOpenDialog(true);
  };

  // Delete düyməsi basanda
  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      deleteBlogMutation.mutate(id);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isEmpty = Object.values(form).some((val) => !val.trim());
    if (isEmpty) {
      toast.error("Fill all fields");
      return;
    }

    if (isEditing && editId) {
      updateBlogMutation.mutate({ ...form, _id: editId });
    } else {
      createBlogMutation.mutate(form);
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
    <div className="w-[1000px] px-10 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold dark:text-white">
          Blogs Management
        </h1>
        <button
          onClick={() => {
            resetForm();
            setOpenDialog(true);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow"
        >
          <Plus size={18} />
          Add Blog
        </button>
      </div>

      <div className="overflow-x-auto shadow rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Author</th>
              <th className="px-6 py-3">Post Date</th>
              <th className="px-6 py-3">Content</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {blogData?.map((blog: any) => (
              <tr
                key={blog._id}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                <td className="px-6 py-4">
                  {blog.imageUrl ? (
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                  ) : (
                    <span className="text-gray-400 italic">No image</span>
                  )}
                </td>

                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white"
                  title={blog.title}
                >
                  {blog.title}
                </td>

                <td
                  className="px-6 py-4 text-gray-700 dark:text-gray-300"
                  title={blog.category}
                >
                  {blog.category?.split(" ").slice(0, 3).join(" ") +
                    (blog.category?.split(" ").length > 3 ? "..." : "")}
                </td>

                <td
                  className="px-6 py-4 text-gray-700 dark:text-gray-300"
                  title={blog.author}
                >
                  {blog.author}
                </td>

                <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                  {blog.postDate
                    ? new Date(blog.postDate).toLocaleDateString()
                    : ""}
                </td>

                <td
                  className="px-6 py-4 text-gray-700 dark:text-gray-300 max-w-xs"
                  title={blog.content}
                >
                  {blog.content?.split(" ").slice(0, 3).join(" ") +
                    (blog.content?.split(" ").length > 3 ? "..." : "")}
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="ml-4 text-red-600 hover:text-red-800 font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dialog for Add/Edit */}
      <CustomDialog
        open={openDialog}
        setOpen={(val) => {
          setOpenDialog(val);
          if (!val) resetForm();
        }}
        header={isEditing ? "Edit Blog" : "Add New Blog"}
      >
        <form onSubmit={handleSubmit}>
          {[
            ["title", "Blog Title", "text"],
            ["content", "Content", "textarea"],
            ["author", "Author", "text"],
            ["category", "Category", "text"],
            ["postDate", "Post Date", "date"],
            ["imageUrl", "Image URL", "text"],
          ].map(([name, label, type]) => (
            <div className="mb-4" key={name}>
              <label className="block mb-1 text-sm font-medium">{label}</label>
              {type === "textarea" ? (
                <textarea
                  name={name}
                  value={(form as any)[name]}
                  onChange={handleChange}
                  className="border rounded-md p-2 w-full"
                />
              ) : (
                <input
                  type={type as string}
                  name={name}
                  value={(form as any)[name]}
                  onChange={handleChange}
                  className="border rounded-md p-2 w-full"
                />
              )}
            </div>
          ))}
          <div className="mt-6 flex justify-end">
            <button
              disabled={
                createBlogMutation.isPending || updateBlogMutation.isPending
              }
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg disabled:opacity-50"
              type="submit"
            >
              {isEditing
                ? updateBlogMutation.isPending
                  ? "Updating..."
                  : "Update Blog"
                : createBlogMutation.isPending
                ? "Creating..."
                : "Add Blog"}
            </button>
          </div>
        </form>
      </CustomDialog>
    </div>
  );
};

export default AdminBlogs;
