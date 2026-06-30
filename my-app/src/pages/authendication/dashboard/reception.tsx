import {
  FaHospital,
  FaUserPlus,
  FaCalendarCheck,
  FaUsers,
  FaSignOutAlt
} from "react-icons/fa";
import "./reception.css";
const ReceptionDashboard = () => {
  return (
    <div className="reception-container">
      <div className="reception-card">
        <div className="reception-logo">
          <FaHospital />
        </div>
        <h1>Reception Dashboard</h1>
        <p>HealthCare Appointment System</p>
        <div className="reception-options">


          <div className="option-card">

            <FaCalendarCheck />

            <h3>Today's Booking</h3>

            <p>20 Appointments</p>

          </div>




          <div className="option-card">

            <FaUsers />

            <h3>Patient Queue</h3>

            <p>15 Patients</p>

          </div>




          <div className="option-card">

            <FaUserPlus />

            <h3>Registration</h3>

            <p>Add New Patient</p>

          </div>


        </div>



        <button className="logout">

          <FaSignOutAlt />

          Logout

        </button>



      </div>


    </div>
  );
};
export default ReceptionDashboard;