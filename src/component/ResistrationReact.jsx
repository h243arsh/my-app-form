import React, { useState } from 'react'
import "./index.css";


const ResistrationReact = () => {
    const [user,setUser]=useState({
        firstName:"",
      lastName:"",
      email:"",
      password:"",
      phoneNumber:"",
    });
const handleInputChange=(event)=>{
    const {name,value}=event.target;
    setUser((prev)=>({...prev,[name]:value}))
    console.log(user)


}

const handleFormSubmit=(event)=>{
    event.preventDefault();
    console.log(user)


}






  return (
    <>
    <form onClick={handleFormSubmit} >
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
            value={user.firstName}
            onChange={handleInputChange}
            />

            <label htmlFor='lastName'>
             <b>LastName</b>
            </label>
            <input 
            type="text" 
            name='lastName'
            placeholder='enter Last name'
            value={user.lastName}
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
            value={user.email}
            required
            onChange={handleInputChange}

             />

             <label htmlFor='password'>
              <b>Password</b>
             </label>
             <input 
             type="password"
             name='password'
             value={user.password}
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
             value={user.phoneNumber}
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

export default ResistrationReact