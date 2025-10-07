import { createBrowserRouter } from "react-router";
import Home from './../Pages/Home';
import MainLayout from './../Layout/MainLayout';
import Error from './../Pages/Error';
import Wishlist from "../Pages/Wishlist";
import AllProducts from "../Pages/AllProducts";
import ProductCart from "../Pages/ProductCart";
import ProductDetails from "../Pages/ProductDetails";


const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
        loader: () => fetch('../furnitureData.json'),
        hydrateFallbackElement: <h1 className="text-center text-3xl">Loading...</h1>
      },
      {
        path: "/productCart",
        Component: ProductCart,
      },
      {
        path: "/wishlist",
        Component: Wishlist,
      },
      {
        path: "/allProducts",
        Component: AllProducts,
      },
      {
        path: "/productDetails/:id",
        Component: ProductDetails,
      },
    ]
  },
]);

export default router