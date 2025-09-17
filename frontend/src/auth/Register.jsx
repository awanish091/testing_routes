import React from "react";
import {
  Registereee,
  Logineee,
  Proceedeee,
} from "/src/handlingRoutes/HandlingPostRoutes.jsx";

const Login = () => {
  return (
    <div>
      {/* <HandlingRoute link="http://localhost:3000/api/register" /> */}
      <Registereee link="http://localhost:3000/api/register" />
    </div>
  );
};

export default Login;
