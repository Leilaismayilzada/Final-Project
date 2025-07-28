import { getApi } from '@/http/api';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import BlogDetailClient from '@/components/BlogDetails';

interface PageProps {
  params: { id: string };
}

const BlogDetailPage = async ({ params }: PageProps) => {
  const blog = await getApi(`/api/blogs/${params.id}`);
  if (!blog?._id) notFound();

  return <BlogDetailClient blog={blog} />;
};

export default BlogDetailPage;
