"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FaPlus } from "react-icons/fa";

// TypeScript interfeys
interface CustomDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  header: string;
  children: React.ReactNode;
  showTrigger?: boolean; // optional trigger button
}

const CustomDialog: React.FC<CustomDialogProps> = ({
  open,
  setOpen,
  header,
  children,
  showTrigger = false,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {showTrigger && (
        <DialogTrigger asChild>
          <button className="flex items-center gap-2 bg-pink-600 hover:bg-pink-800 text-white px-4 py-2 rounded-xl transition">
            <FaPlus />
            Add Product
          </button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[425px] dark:bg-gray-900 dark:text-white">
        <DialogHeader>
          <DialogTitle>{header}</DialogTitle>
          <DialogDescription>
            Fill in the product details below.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
};

export default CustomDialog;
