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

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;