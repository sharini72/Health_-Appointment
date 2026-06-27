import { useState } from "react";
import { Link } from "react-router-dom";
import "./mainDashboard.css";

// Mock data for appointments
const INITIAL_APPOINTMENTS = [
  { id: 1, patient: "Sarah Jenkins", Doctor: "Dr. Olivia Wilson", time: "09:30 AM", status: "Confirmed", type: "Cardiology" },
  { id: 2, patient: "Michael Chang", Doctor: "Dr. Alex Kovalev", time: "11:00 AM", status: "Pending", type: "Pediatrics" },
  { id: 3, patient: "Emma Watson", Doctor: "Dr. Jessica Taylor", time: "02:15 PM", status: "Confirmed", type: "Dermatology" },
];

const Dashboard = () => {
  const [appointments] = useState(INITIAL_APPOINTMENTS);

  return (
    <div className="dashboard-container"> 
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-logo">🏥</span>
          <h2>HealthCare</h2>
        </div>
        <nav className="sidebar-menu"> 
          <Link to="/dashboard" className="menu-item active">📊 Overview</Link>
          <Link to="/admin"className="menu-item">🏥 Admin</Link>
          <Link to="/patient"className="menu-item">👥 Patients</Link>
          <Link to="/doctor"className="menu-item">🩺 Doctors</Link>
         
        </nav>
        <div className="sidebar-footer">
          <Link to="/login" className="logout-btn">🚪 Logout</Link>
        </div>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <div className="welcome-text">
            <h1>Welcome Back, Admin! 👋</h1>
            <p>Here is what's happening with your clinic today.</p>
          </div>
          <div className="user-profile">
            <div className="avatar">👩‍⚕️</div>
            <div className="user-info">
              <span className="user-name">Dr. Sarah</span>
              <span className="user-role">Administrator</span>
            </div>
          </div>
        </header>

        {/* Analytics Stats Cards */}
        <section className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <h3>12</h3>
              <p>Appointments Today</p>
            </div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>1,420</h3>
              <p>Total Patients</p>
            </div>
          </div>
          <div className="stat-card purple">
            <div className="stat-icon">🩺</div>
            <div className="stat-info">
              <h3>28</h3>
              <p>Active Doctors</p>
            </div>
          </div>
          <div className="stat-card pink">
            <div className="stat-icon">💖</div>
            <div className="stat-info">
              <h3>98%</h3>
              <p>Satisfaction</p>
            </div>
          </div>
        </section>

        {/* Data Table Section */}
        <section className="table-section">
          <div className="table-header">
            <h2>Upcoming Appointments</h2>
            <button className="add-btn">✨ New Appointment</button>
          </div>
          <div className="table-responsive">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Assigned Doctor</th>
                  <th>Specialty</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td className="patient-name">{appointment.patient}</td>
                    <td>{appointment.Doctor}</td>
                    <td>
                      <span className="type-badge">{appointment.type}</span>
                    </td>
                    <td className="time-text">🕒 {appointment.time}</td>
                    <td>
                      <span className={`status-badge ${appointment.status.toLowerCase()}`}>
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;