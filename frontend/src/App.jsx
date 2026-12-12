
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SoilForm from "./pages/SoilForm";
import CropResult from "./pages/CropResult";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/soil-form" element={<SoilForm />} />
        <Route path="/recommend" element={<SoilForm />} />
        <Route path="/crop-result" element={<CropResult />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
