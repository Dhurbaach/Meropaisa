import React from "react";
import Home from "./pages/Dashboard/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";
import { BrowserRouter as Router, Route, Routes,Navigate } from "react-router-dom";
import UserProvider from "./context/userContext";


export default function App() {
  return (
    <UserProvider>
    <div >
      <Router> 
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/dashboard" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/income"  exact element={<Income />} />
          <Route path="/expense" exact element={<Expense />} />
        </Routes>
      </Router>
    </div>
    </UserProvider>
  )
}

const Root=()=>{
  const isAuthenticated=!!localStorage.getItem("token");
  //Redirect to dashboard if authenticated, otherwise to login
  return isAuthenticated ? <Navigate to="/dashboard"/> : <Navigate to="/login"/>
}