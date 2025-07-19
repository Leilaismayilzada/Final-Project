import Breadcrumb from "@/components/Breadcrumbs/Breadcrumbs";
import ShopContainer from "@/components/ShopContainer";
import React from "react";

const ShopPage = () => {
  return (
    <>
      <div className="px-4 py-4">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
          ]}
        />
      </div>

      <div className="grid grid-cols-12 gap-4 px-4">
        <div className="col-span-3 bg-gray-100 p-4 rounded-md">
          <h2 className="text-lg font-semibold mb-2">Filter</h2>
        </div>
        <div className="col-span-9">
          <ShopContainer />
        </div>
      </div>
    </>
  );
};

export default ShopPage;
