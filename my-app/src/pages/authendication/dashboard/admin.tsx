import "./admin.css";
const AdminDashboard = () => {
return (
<div className="admin-dashboard">
  <div className="admin-header">
    <div>
      <h1>🏥 HealthCare Admin</h1>
      <p>Hospital Management System</p>
    </div>
    <div className="admin-profile">👩‍💼Admin</div>
  </div>
  <div className="admin-cards">
    <div className="admin-card">
      <span>👥</span>
      <h3>Total Patients</h3>
      <h2>500+</h2>
      <p>Active Patients</p>
    </div>
    <div className="admin-card"><span>👨‍⚕️</span>
      <h3> Doctors</h3>
      <h2>100+</h2>
      <p>Registered Doctors</p>
    </div>
    <div className="admin-card">
        <span>📅</span>
        <h3>Appointments</h3>
        <h2>250+</h2>
        <p>Today's Bookings </p>
    </div>
  </div>
  <div className="admin-content">
    <div className="report-box">
        <h2>📊 Hospital Reports</h2>
        <div className="report">✅ Appointments Managed</div>
        <div className="report">✅ Doctors Verified</div>
        <div className="report">✅ Patient Records Updated</div>
    </div>
    <div className="quick-box">
        <h2>Quick Actions</h2>
        <button>➕ Add Doctor</button>
        <button>📋 View Patients</button>
        <button>⚙️ Settings</button>
    </div>
  </div>
</div>
);
};
export default AdminDashboard;