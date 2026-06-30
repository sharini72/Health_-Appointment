import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaHospital,
  FaChartBar,
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaSignOutAlt,
  FaClock,
  FaPlus,
  FaUserTie,
  FaUser
} from "react-icons/fa";

import "./mainDashboard.css";



const INITIAL_APPOINTMENTS = [

  {
    id:1,
    patient:"Sarah Jenkins",
    doctor:"Dr. Olivia Wilson",
    time:"09:30 AM",
    status:"Confirmed",
    type:"Cardiology"
  },


  {
    id:2,
    patient:"Michael Chang",
    doctor:"Dr. Alex Kovalev",
    time:"11:00 AM",
    status:"Pending",
    type:"Pediatrics"
  },


  {
    id:3,
    patient:"Emma Watson",
    doctor:"Dr. Jessica Taylor",
    time:"02:15 PM",
    status:"Confirmed",
    type:"Dermatology"
  }

];





const Dashboard = () => {


const [appointments] = useState(INITIAL_APPOINTMENTS);



return (

<div className="dashboard-container">





{/* SIDEBAR */}


<aside className="sidebar">



<div className="sidebar-brand">


<div className="brand-logo">

<FaHospital/>

</div>


<h2>
HealthCare
</h2>


</div>





<nav className="sidebar-menu">





<Link 
to="/dashboard" 
className="menu-item active"
>

<FaChartBar/>

Overview

</Link>







<Link 
to="/admin" 
className="menu-item"
>

<FaHospital/>

Admin

</Link>







<Link 
to="/reception" 
className="menu-item"
>

<FaUserTie/>

Reception

</Link>







<Link 
to="/patient" 
className="menu-item"
>

<FaUsers/>

Patients

</Link>







<Link 
to="/doctor" 
className="menu-item"
>

<FaUserMd/>

Doctors

</Link>






</nav>






<div className="sidebar-footer">


<Link 
to="/login" 
className="logout-btn"
>

<FaSignOutAlt/>

Logout

</Link>



</div>



</aside>








{/* MAIN CONTENT */}



<main className="main-content">





<header className="dashboard-header">



<div className="welcome-text">


<h1>

Welcome Back, Admin 👋

</h1>


<p>

Here is what's happening with your clinic today.

</p>


</div>






<div className="user-profile">



<div className="avatar">

<FaUser/>

</div>



<div>


<span className="user-name">

Dr. Sarah

</span>


<span className="user-role">

Administrator

</span>


</div>



</div>



</header>









{/* STAT CARDS */}



<section className="stats-grid">



<div className="stat-card">

<FaCalendarCheck className="stat-icon"/>

<div>

<h3>
12
</h3>

<p>
Appointments Today
</p>

</div>


</div>







<div className="stat-card">


<FaUsers className="stat-icon"/>


<div>

<h3>
1420
</h3>


<p>
Total Patients
</p>


</div>


</div>







<div className="stat-card">


<FaUserMd className="stat-icon"/>


<div>

<h3>
28
</h3>


<p>
Doctors
</p>


</div>


</div>







<div className="stat-card">


<FaUserTie className="stat-icon"/>


<div>


<h3>
15
</h3>


<p>
Reception Staff
</p>


</div>


</div>





</section>









{/* TABLE */}



<section className="table-section">



<div className="table-header">


<h2>

Upcoming Appointments

</h2>




<button className="add-btn">

<FaPlus/>

New Appointment

</button>



</div>







<table className="appointments-table">


<thead>


<tr>

<th>
Patient
</th>


<th>
Doctor
</th>


<th>
Specialty
</th>


<th>
Time
</th>


<th>
Status
</th>


</tr>


</thead>






<tbody>



{
appointments.map((item)=>(



<tr key={item.id}>


<td>

{item.patient}

</td>




<td>

{item.doctor}

</td>





<td>

<span className="type-badge">

{item.type}

</span>


</td>





<td>


<FaClock/>

{item.time}


</td>





<td>

<span className="status-badge">

{item.status}

</span>


</td>




</tr>



))

}




</tbody>




</table>






</section>





</main>





</div>

);


};



export default Dashboard;