import { Navigate } from "react-router-dom"
const VendorProtectedRoute = ({ children }) => {
    const Role = localStorage.getItem('role');
    if (Role === 'vendor') {
        return children;
    } else {
        return <Navigate to="/" />
    }
}

export default VendorProtectedRoute
