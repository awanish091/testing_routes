// import React from "react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Notes, Proceedeee } from "../handlingRoutes/HandlingPostRoutes";
// import Proceed from "../handlingRoutes/HandlingPostRoute";

/// notes

const Sec = ({ token }) => {
  return (
    <div>
      {/* <HandlingRoute link="http://127.0.0.1:3000/api/sec" /> */}
      <Proceedeee link="http://127.0.0.1:3000/api/sec" token={token} />
      <Notes token={token} />
    </div>
  );
};

export default Sec;
