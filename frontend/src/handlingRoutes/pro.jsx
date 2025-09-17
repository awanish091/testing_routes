import { Outlet, Navigate } from "react-router-dom";

const Pro = () => {
  const user = true; // Replace with your authentication logic
  return user ? <Outlet /> : <Navigate to="/login" />;
};
export default Pro;
