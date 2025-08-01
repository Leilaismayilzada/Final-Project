'use client';
import React, { useState } from 'react';
import ProductTable from '@/components/AdminComponents/ProductTable';
import { FaPlus } from 'react-icons/fa';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const AdminProductsPage = () => {
  const [openAddProduct, setOpenAddProduct] = useState(false);

  return (
    <div className="p-6 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <ProductTable />
    </div>
  );
};

export default AdminProductsPage;
