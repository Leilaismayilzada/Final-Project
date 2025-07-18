export type ProductsCardsProps = {
    name: string
    imageUrl: string
    hoverImgUrl?: string
    description?: string
    price: number | string
    discountPrice: number | string
    category?: string
    size?: string
    color?: string[] // Bu çox vacibdir!
  }
  
  export type VariantType = {
    colorId: string;
    sizeId: string;
    imageUrl: string;
    hoverImgUrl: string;
    stock: string;
  };
  