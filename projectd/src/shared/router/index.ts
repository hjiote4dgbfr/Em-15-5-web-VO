import { createBrowserRouter } from "react-router";
import App from "../../App";
import About from "../../pages/About";
import Blog from "../../pages/Blog";
import Blogs from "../../pages/Blogs";
import Login from "../../pages/Login";
import Product from "../../pages/Product";
import ProductList from "../../pages/ProductList";
import Registration from "../../pages/Registration";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/about",
    Component: About,
  },
  {
    path: "/products",
    Component: ProductList,
  },
    {
    path: "/blog",
    Component: Blog,
  },
      {
    path: "/blogs",
    Component: Blogs,
  },
      {
    path: "/login",
    Component: Login,
  },
      {
    path: "/product",
    Component: Product,
  },
      {
    path: "/productList",
    Component: ProductList,
  },
      {
    path: "/registration",
    Component: Registration,
  }
]);