
// import { useEffect, useState } from "react";
// import { fetchAllProducts } from "../../services/adminProduct.api";
// import type { Product } from "../../types/product.types";

// const UserProductList = () => {
//   const [products, setProducts] = useState<Product[]>([]);

//   // ---------------- FETCH PRODUCTS ----------------
//   const loadProducts = async () => {
//     const res = await fetchAllProducts();
//     setProducts(res.data.products);
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   return (
//     <>
//       <h2>User Products</h2>

//       <div


//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
//           gap: 20,
//           marginTop: 20
//         }}
//       >

        
        

         

//         {products.map((product) => (
//           <div
//             key={product._id}
//             style={{
//               border: "1px solid #ddd",
//               padding: 15,
//               borderRadius: 8
//             }}
//           >
//             <h5>{product.name}</h5>
//             <p>{product.description}</p>
//             <b>₹ {product.price}</b>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default UserProductList;


import { useEffect, useState } from "react";
import { fetchAllProducts } from "../../services/adminProduct.api";
import type { Product } from "../../types/product.types";

const UserProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = async () => {
    const res = await fetchAllProducts();
    setProducts(res.data.products);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
      <h2>User Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 20,
          marginTop: 20
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              borderRadius: 8
            }}
          >

            {/* PRODUCT IMAGE */}
            {product.image && (
              <img
                src={`http://localhost:9353${product.image}`}
                alt={product.name}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "contain",
                  marginBottom: 10
                }}
              />
            )}

            <h5>{product.name}</h5>
            <p>{product.description}</p>
            <b>₹ {product.price}</b>

          </div>
        ))}
      </div>
    </>
  );
};

export default UserProductList;