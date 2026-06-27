import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/authendication/login";
import Register from "./pages/authendication/register";

import Dashboard from "./pages/authendication/dashboard/mainDashboard";
import PatientDashboard from "./pages/authendication/dashboard/patient";
import DoctorDashboard from "./pages/authendication/dashboard/doctor";
import AdminDashboard from "./pages/authendication/dashboard/admin";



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







        {/* 404 */}


        <Route

          path="*"

          element={


            <div className="error-page">


              <h1>
                404 😢
              </h1>


              <h2>
                Page Not Found
              </h2>


              <p>
                The page you are looking for doesn't exist.
              </p>


            </div>


          }

        />



      </Routes>



    </BrowserRouter>


  );

}



export default App;