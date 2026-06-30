import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/authendication/login";
import Register from "./pages/authendication/register";

import Dashboard from "./pages/authendication/dashboard/mainDashboard";
import PatientDashboard from "./pages/authendication/dashboard/patient";
import DoctorDashboard from "./pages/authendication/dashboard/doctor";
import AdminDashboard from "./pages/authendication/dashboard/admin";
import ReceptionDashboard from "./pages/authendication/dashboard/reception"



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate 
              to="/login" replace />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/patient"
          element={<PatientDashboard />}
        />

        <Route
          path="/doctor"
          element={<DoctorDashboard />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}

        />

        <Route
         path="/reception"
         element={<ReceptionDashboard/>}
         />
      </Routes>
    </BrowserRouter>
  );
}
export default App;