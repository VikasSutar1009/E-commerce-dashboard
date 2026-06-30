import "../styles/Form.css";
import { useState } from "react";

function ProductForm({ addNewProduct }) {
  const [product, setProduct] = useState({
    title: "",
    price: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addNewProduct(product);

    setProduct({
      title: "",
      price: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Product Name"
        value={product.title}
        onChange={(e) =>
          setProduct({
            ...product,
            title: e.target.value
          })
        }
      />

      <input
        placeholder="Price"
        type="number"
        value={product.price}
        onChange={(e) =>
          setProduct({
            ...product,
            price: e.target.value
          })
        }
      />

      <button>Add Product</button>
    </form>
  );
}

export default ProductForm;