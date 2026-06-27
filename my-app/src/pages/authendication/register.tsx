import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";


const Register = () => {


  const navigate = useNavigate();


  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("");



  const handleSubmit = (e:FormEvent<HTMLFormElement>) => {

    e.preventDefault();


    if(
      name === "" ||
      email === "" ||
      password === "" ||
      role === ""
    ){

      alert("Please complete all details 🏥");

      return;

    }



    alert("Welcome to HealthCare Family 💙");


    navigate("/dashboard");


  };




  return (


    <div className="register-container">



      <div className="register-card">



        <div className="register-icon">

          🏥

        </div>



        <h1>
          HealthCare
        </h1>



        <p>
          Appointment Management System
        </p>




        <form onSubmit={handleSubmit}>


          <div className="input-box">

            <label>
              Full Name
            </label>

            <input

              type="text"

              placeholder="Enter your full name"

              value={name}

              onChange={(e)=>setName(e.target.value)}

            />

          </div>





          <div className="input-box">

            <label>
              Email
            </label>


            <input

              type="email"

              placeholder="Enter your email"

              value={email}

              onChange={(e)=>setEmail(e.target.value)}

            />

          </div>





          <div className="input-box">


            <label>
              Password
            </label>


            <input

              type="password"

              placeholder="Create password"

              value={password}

              onChange={(e)=>setPassword(e.target.value)}

            />

          </div>






          <div className="input-box">


            <label>
              Account Type
            </label>


            <select

              value={role}

              onChange={(e)=>setRole(e.target.value)}

            >

              <option value="">
                Choose role
              </option>


              <option value="Patient">
                Patient
              </option>


              <option value="Doctor">
                Doctor
              </option>


            </select>


          </div>





          <div className="check">


            <input type="checkbox"/>


            <span>
              I agree to Terms & Conditions
            </span>


          </div>






          <button type="submit">

            Create Account ✨

          </button>




        </form>





        <div className="login-link">


          Already registered?


          <Link to="/">

            Login

          </Link>


        </div>



      </div>



    </div>


  );

};



export default Register;