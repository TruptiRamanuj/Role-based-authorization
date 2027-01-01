import { Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import SubAdmin from "./pages/SubAdmin";
import Student from "./pages/Student";

export default function App() {

  return (

    <AuthProvider>

      <div className="auth-background">


        <Routes>

          <Route path="/" element={<Login />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
          
          <Route path="/admin" element={<Admin />} />

          <Route path="/subadmin" element={<SubAdmin />} />

          <Route path="/student" element={<Student />} />

        </Routes>

      </div>

    </AuthProvider>

  );

}