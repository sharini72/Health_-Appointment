import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaFileMedical,
  FaClock
} from "react-icons/fa";

import "./doctor.css";


const DoctorDashboard = () => {

return (

<div className="doctor-dashboard">



{/* Header */}

<div className="doctor-header">


<div>

<h1>
<FaUserMd /> Doctor Dashboard
</h1>


<p>
HealthCare Appointment Management System
</p>


</div>



<div className="doctor-icon">

<FaUserMd />

</div>



</div>







{/* Profile */}


<div className="doctor-profile">


<div>


<h2>
Dr. John Smith
</h2>


<p>
Cardiologist
</p>


<p>
⭐ 4.9 Rating | 10 Years Experience
</p>


</div>



<div className="profile-icon">

<FaUserMd />

</div>


</div>








{/* Cards */}



<div className="doctor-cards">



<div className="doctor-card">


<FaUsers className="card-icon"/>


<h3>
Patients
</h3>


<h2>
30+
</h2>


<p>
Today's Patients
</p>


</div>







<div className="doctor-card">


<FaCalendarCheck className="card-icon"/>


<h3>
Appointments
</h3>


<h2>
12
</h2>


<p>
Scheduled Visits
</p>


</div>







<div className="doctor-card">


<FaFileMedical className="card-icon"/>


<h3>
Reports
</h3>


<h2>
8
</h2>


<p>
Medical Reports
</p>


</div>




</div>









{/* Schedule */}


<div className="schedule-box">


<h2>
Today's Schedule 📅
</h2>




<div className="schedule-item">


<div>

<h3>
Sarah Johnson
</h3>


<p>
Heart Checkup
</p>


</div>



<span>

<FaClock/>

09:30 AM

</span>


</div>







<div className="schedule-item">


<div>

<h3>
Michael Lee
</h3>


<p>
General Consultation
</p>


</div>



<span>

<FaClock/>

01:00 PM

</span>



</div>








<div className="schedule-item">


<div>

<h3>
Emma Watson
</h3>


<p>
Follow Up
</p>


</div>



<span>

<FaClock/>

05:00 PM

</span>



</div>





</div>





</div>

);

};


export default DoctorDashboard;