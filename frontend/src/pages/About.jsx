import React from "react";
import HandlingRoute from "../handlingRoutes/HandlingRoute";

const About = () => {
  return (
    <div>
      <HandlingRoute link="http://127.0.0.1:3000/api/about" />
    </div>
  );
};

export default About;
