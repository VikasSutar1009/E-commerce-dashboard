import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import DashboardCards from "./components/DashboardCards";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import Cart from "./components/Cart";

import {
  getProducts,
  addProduct,
  deleteProduct
} from "./services/api";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  const addNewProduct = async (product) => {
    const res = await addProduct(product);

    setProducts([
      res.data,
      ...products
    ]);
  };

  const removeProduct = async (id) => {
    await deleteProduct(id);

    setProducts(
      products.filter(
        (item) => item.id !== id
      )
    );
  };

  const filteredProducts =
    products.filter((item) =>
      item.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);
    }
  };
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  return (
    <>
      <Navbar
        cartCount={cart.length}
        setShowCart={setShowCart}
      />

      <DashboardCards
        products={products}
      />

      <div className="container">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <ProductForm
          addNewProduct={
            addNewProduct
          }
        />
      </div>

      <ProductList
        products={filteredProducts}
        removeProduct={removeProduct}
        addToCart={addToCart}
      />

      {showCart && (
        <Cart
          cart={cart}
          setShowCart={setShowCart}
          removeFromCart={removeFromCart}
        />
      )}
    </>
  );
}

export default App;