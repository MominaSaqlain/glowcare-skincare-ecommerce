import React, { useEffect, useState } from "react";
import axios from "axios";
import OurBestSellers from "./OurBestSellers";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="ourBestSellersMainParent">
      {products.map((item) => (
        <OurBestSellers
          key={item.id}
          id={item.id}              // ✅ THIS WAS MISSING
          title={item.name}
          price={item.price}
          image={`http://127.0.0.1:8000${item.image}`}
        />
      ))}
    </div>
  );
};

export default Products;
