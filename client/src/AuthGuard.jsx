import { Navigate, Outlet } from "react-router-dom";

const AuthGuard = () => {
    const token = localStorage.getItem("jwt");
    return token ? <Outlet /> : <Navigate to="/login" />;
};

export default AuthGuard;