// 'use client';

// import React, { useState } from 'react';
// import ShopProductsCard, {
//   ProductsCardsProps,
//   ProductVariant,
// } from './ShopProductsCard';
// import CartDrawer from '../CartDrawer';

// const ShopProductsCardList = ({
//   products,
// }: {
//   products: ProductsCardsProps[];
// }) => {
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [cartItems, setCartItems] = useState<any[]>([]);
//   const [subtotal, setSubtotal] = useState(0);

//   const handleAddToCart = (
//     product: ProductsCardsProps,
//     variant: ProductVariant,
//   ) => {
//     const price = Number(product.discountPrice ?? product.price);
//     const item = {
//       name: product.name,
//       imageUrl: variant.imageUrl,
//       price,
//       quantity: 1,
//     };

//     const updatedItems = [...cartItems, item];
//     setCartItems(updatedItems);
//     setSubtotal(updatedItems.reduce((acc, i) => acc + i.price * i.quantity, 0));
//     setDrawerOpen(true);
//   };

//   return (
//     <>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {products.map((p) => (
//           <ShopProductsCard key={p.id} {...p} onAddToCart={handleAddToCart} />
//         ))}
//       </div>
//       <CartDrawer
//         open={drawerOpen}
//         onClose={() => setDrawerOpen(false)}
//         items={cartItems}
//         subtotal={subtotal}
//       />
//     </>
//   );
// };

// export default ShopProductsCardList;
