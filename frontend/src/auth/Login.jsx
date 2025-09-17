import React, { useState, useEffect } from "react";
import { Logineee } from "../handlingRoutes/HandlingPostRoutes";
// import Logout from "./Logout"; // Import Logout component

const Login = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    console.log("Token in Login Page:", token); // Debugging
  }, [token]);

  return (
    <div>
      <Logineee link="http://localhost:3000/api/login" setToken={setToken} />
    </div>
  );
};

export default Login;
