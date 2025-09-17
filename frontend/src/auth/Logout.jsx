// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Logout = ({ setToken }) => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token"); // Remove token from localStorage
//     setToken(""); // Clear token state
//     navigate("/login"); // Redirect to login page
//   };

//   return (
//     <button
//       onClick={handleLogout}
//       className="text-zinc-800 bg-red-500 px-3 py-1 rounded"
//     >
//       Logout
//     </button>
//   );
// };

// export default Logout;
import React from "react";

const Logout = () => {
  return <div>Logout</div>;
};

export default Logout;
