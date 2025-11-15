import CartPage from "pages/CartPage";
import ProductsPage from "pages/ProductsPage";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <ProductsPage />,
  },
  {
    path: "cart",
    element: <CartPage />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
