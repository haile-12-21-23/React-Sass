import React from "react";
import Home from "./pages/home/Home"
import {
  createBrowserRouter,
  RouterProvider,
 Outlet
} from "react-router-dom"
import Users from "./pages/users/Users";
import Products from "./pages/products/Products";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Menu from "./components/menu/Menu";
import Login from "./pages/login/Login";
// @ts-ignore -- SCSS is loaded by the bundler and has no TypeScript declarations.
import "./styles/global.scss"
import User from "./pages/user/User";
import Product from "./pages/product/Product";
import Orders from "./pages/orders/Orders";
import Posts from "./pages/posts/Posts";
function App() {

  const Layout = () => {
    return (
      <div className="main">
        <Navbar />
        <div className="container">
          <div className="menuContainer">
            <Menu/>
          </div>
          <div className="contentContainer"><Outlet/></div>

        </div>
        <Footer/>
      </div>
    )
  }
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
        element:<Home/>,},
        {
          path: "/users",
        element:<Users/>,},
        {
          path: "/products",
        element:<Products/>,},
        {
          path: "/users/:id",
        element:<User/>,},
        {
          path: "/products/:id",
        element:<Product/>,},
        {
          path: "/orders",
        element:<Orders/>,},
        {
          path: "/posts",
        element:<Posts/>,},

      ]
    }, {
      path: "/login",
      element:<Login/>

    }
]);
  return (
  < RouterProvider router={router}/>
  )
}
export default App