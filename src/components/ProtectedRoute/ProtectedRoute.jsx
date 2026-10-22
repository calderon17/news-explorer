import { Navigate } from "react-router-dom";

function ProtectedRoute ({ isLoggedIn, children, rediretectTo = "/" }) {
    if (!isLoggedIn) {
        return <Navigate to={rediretectTo}  replace />
    }

    return children;
}

export default ProtectedRoute;