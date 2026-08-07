import "bootstrap/dist/css/bootstrap.min.css"
import "./assets/css/login.css"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from './pages/Login';
import Register from "./pages/Register";
import PageNotFound from "./components/PageNotFound";
import Home from "./pages/users/Home";
import About from "./pages/users/About";
import Products from "./pages/users/Products";
import Cart from "./pages/users/Cart";
import Profile from "./pages/users/Profile";
import UserProtectedRoute from "./components/UserProtectedRoute";
import VendorDashboard from "./pages/venders/VendorDashboard";
import {AddProduct} from './pages/venders/AddProduct';
import ViewOrders from './pages/venders/ViewOrders';
import ViewProduct from "./pages/venders/ViewProduct";
import VendorProfile from './pages/venders/VendorProfile';
import VendorProtectedRoute from "./components/VendorProtectedRoute";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* users routers  */}
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={
          <UserProtectedRoute>
            <Products />
          </UserProtectedRoute>} />
        <Route path="cart" element={
          <UserProtectedRoute>
            <Cart />
          </UserProtectedRoute>
        } />
        <Route path="user-profile" element={<Profile />} />

        {/* vender routers  */}
        <Route path="dashboard" element={
          <VendorProtectedRoute>
            <VendorDashboard />
          </VendorProtectedRoute>
        } />
        <Route path="add-product" element={
          <VendorProtectedRoute>
            <AddProduct />
          </VendorProtectedRoute>
        } />
        <Route path="orders" element={
          <VendorProtectedRoute>
            <ViewOrders />
          </VendorProtectedRoute>
        } />
        <Route path="view-products" element={
          <VendorProtectedRoute>
            <ViewProduct />
          </VendorProtectedRoute>
        } />
        <Route path="vendor-profile" element={
          <VendorProtectedRoute>
            <VendorProfile />
          </VendorProtectedRoute>
        } />



        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;