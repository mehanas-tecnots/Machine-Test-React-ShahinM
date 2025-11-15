// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./app.css";
import App from "./App.jsx";
import { CartProvider } from "contexts/cartContext";
import { ProductProvider } from "contexts/productContext";

createRoot(document.getElementById("root")).render(
  <ProductProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ProductProvider>
);
