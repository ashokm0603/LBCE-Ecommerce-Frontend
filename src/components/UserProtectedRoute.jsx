import { Navigate } from "react-router-dom"

const UserProtectedRoute = ({ children }) => {
    const role = localStorage.getItem('role');
    if (role === 'user') {
        return children
    } else {
        return <Navigate to="/ " />
    }

}

export default UserProtectedRoute
