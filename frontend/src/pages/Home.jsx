// import React from "react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import HandlingRoute from "../handlingRoutes/HandlingRoute";

const Home = () => {
  return (
    <div>
      <HandlingRoute link="http://127.0.0.1:3000/api" />
    </div>
  );
};

export default Home;
