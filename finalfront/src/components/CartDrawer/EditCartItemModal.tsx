// 'use client';

// import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { Dialog } from '@headlessui/react';
// import { X, Plus, Minus } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { useCartStore, CartItem } from '@/store/useCartStore';
// import { getApi } from '@/http/api';

// interface VariantOption {
//   _id: string;
//   imageUrl: string;
//   hoverImgUrl?: string;
//   stock: number;
//   color: { name: string; code: string };
//   size: { name: string };
// }

// interface ProductQuickAddModalProps {
//   open: boolean;
//   onClose: () => void;
//   name: string;
//   price: number;
//   productId: string;
//   replaceMode?: boolean;
//   onReplace?: (newItem: CartItem) => void;
// }

// const ProductQuickAddModal: React.FC<ProductQuickAddModalProps> = ({
//   open,
//   onClose,
//   name,
//   price,
//   productId,
//   replaceMode = false,
//   onReplace,
// }) => {
//   const [variants, setVariants] = useState<VariantOption[]>([]);
//   const [selectedIdx, setSelectedIdx] = useState(0);
//   const [quantity, setQuantity] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [product, setProduct] = useState<any>(null);
//   const { addItem } = useCartStore();

//   useEffect(() => {
//     if (!open || !productId) return;

//     setLoading(true);

//     getApi(`/api/mainproducts/${productId}`)
//       .then((res) => {
//         const data = res?.data ?? res;
//         if (!data || !data._id) {
//           setProduct(null);
//           setVariants([]);
//         } else {
//           setProduct(data);
//           setVariants(data.variants || []);
//         }
//       })
//       .catch(() => {
//         setProduct(null);
//         setVariants([]);
//       })
//       .finally(() => setLoading(false));
//   }, [open, productId]);

//   const selected = variants[selectedIdx];

//   const handleAction = () => {
//     if (!selected) return;
//     const item: CartItem = {
//       name,
//       price,
//       quantity,
//       imageUrl: selected.imageUrl,
//       productId,
//       variants,
//     };

//     if (replaceMode && onReplace) {
//       onReplace(item);
//     } else {
//       addItem(item);
//     }

//     onClose();
//   };

//   return (
//     <Dialog open={open} onClose={onClose} className="relative z-50">
//       <div className="fixed inset-0 bg-black/40" />
//       <div className="fixed inset-0 flex items-center justify-center p-4">
//         <Dialog.Panel className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative">
//           <button onClick={onClose} className="absolute top-4 right-4">
//             <X size={20} />
//           </button>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="relative w-full h-64 bg-gray-100">
//               {selected ? (
//                 <Image
//                   src={selected.imageUrl}
//                   alt={name}
//                   fill
//                   className="object-cover"
//                 />
//               ) : (
//                 <p className="text-sm text-gray-400 p-4">Loading image...</p>
//               )}
//             </div>

//             <div>
//               <h2 className="text-xl font-bold mb-2">{name}</h2>
//               <p className="text-lg font-semibold mb-4">${price.toFixed(2)}</p>

//               {variants.length === 0 ? (
//                 <p className="text-sm text-gray-500">Loading variants...</p>
//               ) : (
//                 <>
//                   <div className="mb-4">
//                     <span className="block text-sm font-medium mb-1">
//                       Color:
//                     </span>
//                     <div className="flex gap-2">
//                       {variants.map((v, idx) => (
//                         <button
//                           key={v._id}
//                           onClick={() => setSelectedIdx(idx)}
//                           className={`w-6 h-6 rounded-full border-2 ${
//                             idx === selectedIdx
//                               ? 'border-black'
//                               : 'border-gray-300'
//                           }`}
//                           style={{ backgroundColor: v.color?.code ?? '#ccc' }}
//                         />
//                       ))}
//                     </div>
//                   </div>

//                   {selected.size && (
//                     <div className="mb-4">
//                       <span className="text-sm font-medium">Size:</span>{' '}
//                       <span>{selected.size.name}</span>
//                     </div>
//                   )}

//                   <div className="mb-6 flex items-center gap-2">
//                     <Button
//                       variant="outline"
//                       size="icon"
//                       onClick={() =>
//                         setQuantity((prev) => Math.max(1, prev - 1))
//                       }
//                     >
//                       <Minus size={14} />
//                     </Button>
//                     <span className="text-base px-2">{quantity}</span>
//                     <Button
//                       variant="outline"
//                       size="icon"
//                       onClick={() => setQuantity((prev) => prev + 1)}
//                     >
//                       <Plus size={14} />
//                     </Button>
//                   </div>

//                   <Button
//                     className="w-full bg-black text-white hover:bg-gray-900"
//                     onClick={handleAction}
//                   >
//                     {replaceMode ? 'Replace Item' : 'Add to Cart'}
//                   </Button>
//                 </>
//               )}
//             </div>
//           </div>
//         </Dialog.Panel>
//       </div>
//     </Dialog>
//   );
// };

// export default ProductQuickAddModal;
