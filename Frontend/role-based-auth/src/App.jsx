import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import SubAdmin from "./pages/SubAdmin";
import Student from "./pages/Student";
import "./App.css";

export default function App() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <div className="relative z-10 w-full max-w-md px-4">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/subadmin" element={<SubAdmin />} />
            <Route path="/student" element={<Student />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}