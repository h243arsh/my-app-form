import React, { useState } from 'react'
import "./index.css";


const Resistration = () => {
    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [phoneNumber,setPhoneNumber]=useState("");

const handleInputChange=(event)=>{
    const {name,value}=event.target;
    switch(name){
        case "firstName":
        setFirstName(value);
        break; 
        
        case "lastName":
            setLastName(value);
            break;
        case "email":
            setEmail(value);
            break;

        case "password":
            setPassword(value);
            break;
        case "phoneNumber":
            setPhoneNumber(value);
            break;
    }


}

const handleFormSubmit=(event)=>{
    // event.preventDefault();
    const formData={
        firstName,
      lastName,
      email,
      password,
      phoneNumber,
    };
    console.log(formData)


}






  return (
    <>
    <form onSubmit={handleFormSubmit}>
        <div className='container'>
            <h1>
                Sign UP
            </h1>
            <p>
                Please fill in this form to create an account.
            </p>

            <label htmlFor='firstName'><b>First Name</b></label>
            <input 
            type="text" 
            name='firstName'
            placeholder='enter Your Name'
            required
            value={firstName}
            onChange={handleInputChange}
            />

            <label htmlFor='lastName'>
             <b>LastName</b>
            </label>
            <input 
            type="text" 
            name='lastName'
            placeholder='enter Last name'
            value={lastName}
            required
            onChange={handleInputChange}

            />

            <label htmlFor='email'>
            <b>email</b>
            </label>
            <input 
            type="email"
            name='email'
            placeholder='Enter Email'
            value={email}
            required
            onChange={handleInputChange}

             />

             <label htmlFor='password'>
              <b>Password</b>
             </label>
             <input 
             type="password"
             name='password'
             value={password}
             placeholder='password'
             required
             onChange={handleInputChange}
             />

<label htmlFor='phoneNumber'>
              <b>phoneNumber</b>
             </label>
             <input 
             type="phone"
             name='phoneNumber'
             value={phoneNumber}
             placeholder='phoneNumber'
             required
             onChange={handleInputChange}
             />


          <p>
            By creating an account you agree to our
            <a href="#" style={{ color: "dodgerblue" }}>
              Terms & Privacy
            </a>
          </p>

          <div className="clearfix">
            <button type="submit" className="btn">
              Sign Up
            </button>
          </div>





        </div>


    </form>
    </>
  )
}

export default Resistration