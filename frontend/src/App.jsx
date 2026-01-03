import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import AdminDashboard from "./Components/DashBoard/Admin/AdminDashboard";
import EmployeeDashboard from "./Components/DashBoard/EmployeeDashBoard/EmployeeDashBoard";
import NavbarBox from "./Components/Navigation/Navbar";

function App() {
  return (
    <BrowserRouter>
  <NavbarBox/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
