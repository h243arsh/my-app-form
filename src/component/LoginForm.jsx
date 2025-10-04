import React, { useState } from 'react'
import "./index.css"

const LoginForm = () => {
    // const [username,setUserName]=useState("");
    // const [password,setPassword]=useState("");

    const [user,setUser]=useState({
        username:"",
        password:"",
    })
    
    const onChangeHandler=(event)=>{
        const {name,value}=event.target;
        // switch(name){
        //     case "username":
        //     setUserName(value);
        //     break; 
            
        //     case "password":
        //     setPassword(value);
        //     break;
        setUser((prev)=>({

            ...prev,[name]:value
        }))
    
    }


    const handleFormSubmit=(e)=>{
        e.preventDefault();
        // const data={
        //     username,password
            
        // }
        // console.log(data);
        console.log(user);
        setUser({
            username: "",
            password: ""
          });
      

    }

  return (
    <>
    <div className='container'>
        <div className='card'>
            <h1>
               Login Form
            </h1>
            <form onSubmit={handleFormSubmit}>
                <label htmlFor='username'>
                      Username
                </label>
                <input 
                type="text" 
                name='username'
                value={user.username}
                required
                onChange={onChangeHandler}
                />
                <label htmlFor='password'>
                  Password
                </label>
                <input 
                type="text"
                name='password'
                value={user.password}
                required
                onChange={onChangeHandler}
                 />

                <button type='submit'>Login</button>
            </form>
        </div>
    </div>
    </>
  )
}

export default LoginForm