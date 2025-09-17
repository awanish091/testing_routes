import "./App.css";

import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./auth/login";
import Register from "./auth/Register";
import Sec from "./auth/Sec";
// import Pro from "./handlingRoutes/pro";
import {
  Registereee,
  Logineee,
  Proceedeee,
} from "/src/handlingRoutes/HandlingPostRoutes.jsx";
// logout
// import { useNavigate } from "react-router-dom";

// logout

// notes

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  return (
    <div>
      <nav className="bg-gray-800 p-4 flex justify-between">
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/login">Login</Link> | <Link to="/register">Register</Link> |{" "}
        <Link to="/sec">SEC</Link>
      </nav>

      <Routes>
        {/* protected Routes */}
        {/* <Route element={<Pro />}> */}
        <Route path="/sec" element={<Sec token={token} />} />
        <Route
          path="/login"
          element={
            <Logineee
              setToken={setToken}
              link="http://localhost:3000/api/login"
            />
          }
        />
        {/* </Route> */}
        {/* protected Routes */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
};

export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import axios from "axios";

// const API = "http://localhost:3000";

// function Register() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const register = async () => {
//     try {
//       await axios.post(`${API}/register`, { username, password });
//       alert("Registered!");
//     } catch (err) {
//       alert(err.response.data.error);
//     }
//   };

//   return (
//     <div>
//       <h2>Register</h2>
//       <input
//         onChange={(e) => setUsername(e.target.value)}
//         placeholder="Username"
//       />
//       <input
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder="Password"
//         type="password"
//       />
//       <button onClick={register}>Register</button>
//     </div>
//   );
// }

// function Login({ setToken }) {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const login = async () => {
//     try {
//       const res = await axios.post(`${API}/login`, { username, password });
//       setToken(res.data.token);
//       alert("Logged in!");
//     } catch (err) {
//       alert(err.response.data.error);
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>
//       <input
//         onChange={(e) => setUsername(e.target.value)}
//         placeholder="Username"
//       />
//       <input
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder="Password"
//         type="password"
//       />
//       <button onClick={login}>Login</button>
//     </div>
//   );
// }

// function Proceed({ token }) {
//   const [message, setMessage] = useState("");

//   const check = async () => {
//     try {
//       const res = await axios.get(`${API}/proceed`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setMessage(res.data || res);
//     } catch {
//       setMessage("Access denied or invalid token");
//     }
//   };

//   return (
//     <div>
//       <h2>Proceed</h2>
//       <button onClick={check}>Check Login</button>
//       <p>{message}</p>
//     </div>
//   );
// }

// export default function App() {
//   const [token, setToken] = useState("");

//   return (
//     <Router>
//       <nav>
//         <Link to="/">Register</Link> | <Link to="/login">Login</Link> |{" "}
//         <Link to="/proceed">Proceed</Link>
//       </nav>
//       <Routes>
//         <Route path="/" element={<Register />} />
//         <Route path="/login" element={<Login setToken={setToken} />} />
//         <Route path="/proceed" element={<Proceed token={token} />} />
//       </Routes>
//     </Router>
//   );
// }
