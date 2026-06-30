import {FaUser,FaCalendarCheck,FaSignOutAlt,
  FaUserMd,
  FaCapsules
} from "react-icons/fa";

import "./patient.css";


const PatientDashboard = () => {

  return (

    <div className="patient-dashboard">


      {/* Header */}

      <div className="patient-header">

        <div>

          <h1>
            🏥 Patient Portal
          </h1>


          <p>
            HealthCare Appointment System
          </p>

        </div>



        <div className="patient-icon">

          <FaUser />

        </div>


      </div>





      {/* Welcome Card */}

      <div className="welcome-card">


        <div>

          <h2>
            Welcome Back 👋
          </h2>


          <p>
            Keep track of your appointments and health records.
          </p>



          <button>

            <FaCalendarCheck />

            Book Appointment

          </button>


        </div>


        <span>
          🩺
        </span>
      </div>

      <div className="patient-cards">



        <div className="patient-card">

          <FaCalendarCheck className="card-icon"/>

          <h3>
            Appointments
          </h3>

          <h2>
            5
          </h2>

          <p>
            Upcoming Visits
          </p>

        </div>





        <div className="patient-card">


          <FaUserMd className="card-icon"/>


          <h3>
            Doctors
          </h3>


          <h2>
            20
          </h2>


          <p>
            Available Doctors
          </p>


        </div>






        <div className="patient-card">


          <FaCapsules className="card-icon"/>


          <h3>
            Medicines
          </h3>


          <p>
            Active Medicines
          </p>


        </div>



      </div>









      {/* Appointment Box */}


      <div className="appointment-box">


        <h2>
          Next Appointment 📌
        </h2>



        <div className="appointment">


          <div>

            <h3>
              Dr. Sarah Wilson
            </h3>


            <p>
              General Physician
            </p>


          </div>



          <span>
            10:30 AM
          </span>



        </div>


      </div>






      {/* Logout */}


      <button className="logout">


        <FaSignOutAlt/>

        Logout


      </button>





    </div>

  );

};


export default PatientDashboard;