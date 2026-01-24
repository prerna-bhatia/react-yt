import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

import 'bootstrap/dist/css/bootstrap.min.css';

import Navbar from "./navbar";


// import { Routes, Route } from 'react-router-dom';






function App() {
  // const router=createBrowserRouter([{},{}])
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [addUser, setAddUser] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  // REGEX
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const specialCharRegex = /[!@#$%&*()<>,."]/;

  // FETCH USERS
  const fetchUsers = async () => {
    const res = await fetch("http://localhost:3000/users");
    const data = await res.json();
    setUsers(data);
  };
  console.log(search);

 

  

  // EMAIL VALIDATION (REAL-TIME)
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!emailRegex.test(value)) {
      setErrors((prev) => ({ ...prev, email: "Email is incorrect" }));
    } else {
      setErrors((prev) => ({ ...prev, email: null}));
    }
  };

  // PASSWORD VALIDATION (REAL-TIME)
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 8) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must be at least 8 characters",
      }));
    } else if (!specialCharRegex.test(value)) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must contain a special character",
      }));
    } else {
      setErrors((prev) => ({ ...prev, password: null }));
    }
  };

  // CONFIRM PASSWORD VALIDATION
  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);

    if (value !== password) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: "Passwords do not match",
      }));
    } else {
      setErrors((prev) => ({ ...prev, confirmPassword: null }));
    }
  };  

  // CREATE USER (SUBMIT ONLY IF NO ERRORS)
  const createUser = async (e) => {
    e.preventDefault();

    const hasErrors = Object.values(errors).some(err => err !== null);

    if (hasErrors || !name || !email || !password || !confirmPassword) {
      toast.error("Please fix errors before submitting");
      return;
    }


   const result =  await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if(result.ok) {
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
      fetchUsers();
      setAddUser(false);
      toast.success("User created successfully");
    }else {
      toast.success("some thing went wrong!");
    }
    
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = () => {
    
      setAddUser(true);
  }
  return (
   
    
  <>
    <Navbar setSearch={setSearch}/>
    <UserList users={filteredUsers}/>
   

    <div className="container">
      {addUser? (
        <div>
          <h2>Create User</h2>
      <form onSubmit={createUser} className="form">
        <input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleEmailChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={handlePasswordChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
        />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}

        <button class="btn btn-primary" type="submit">Submit</button>
      </form>
          </div>
      ) : (
        <div>
          <ToastContainer />

      <hr />

      <h2>Users List</h2>
      <button onClick={handleAddUser}>Add User</button>
      {users.map((user) => (
        <p key={user._id}>
          <b>{user.name}</b> — {user.email}
        </p>
      ))}
        </div>
      )}

      
    </div>
    </>
  );
}

export default App;



/*import React, { useState } from 'react'
import { ToastContainer ,toast} from 'react-toastify'


const App = () => {
    const [Name, setName] = useState(""); //name - curr value , sertname- function to update value, ""- initial value(empty string)

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setconfirmPassword]=useState("");

    const [error,setError]=useState('');

    const [users, setUsers] = useState([]);

     const fetchUsers = async () => { //function to fetch users from backend, async because api call takes time
    const res = await fetch("http://localhost:3000/users"); //send http get request to backend , wait for the response
    const data = await res.json(); //converts response to js obj, data become array of users
    setUsers(data); //updates users state, react re-renders ui
  };

  

  const createUser = async (e) => { //runs when the form is submitted , e=event obj 
    e.preventDefault();
     //prevents page reload , react apps should not reload page 
  
    await fetch("http://localhost:3000/users", { //send post request 
      method: "POST",
      headers: { //tels backend we are sending json 
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ Name, email, password }), //converts js obj - json string , sent to backend 
    });

    if (password.length<8){
      setError('Password must be 8 characters long')
      return;
    }

    if (password!=confirmPassword){
      setError(' Confirm Password must be same as the Password')
      return;
    }

    if(!/[!@#$%&*()<>,."]/.test(password)){
      setError('Password must contain any special character')
      return;
    }

    setUsers([...users,{Name,email,password}])//jitna purana data vo save ho and jo nya data bn rha vo bhi save hoye.
    
    setError('')
    setName('')
    setEmail('')
    setPassword('')
    setconfirmPassword('')
    fetchUsers();

    toast.success('Login Successful👍', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
            
});


    
  }
  return (
    <div className='h-screen flex items-center justify-center'>
      
      <div className='bg-white rounded-xl p-6 w-96'>
        
        <form onSubmit={(e)=>{
          submitHandler(e)

        }} className='flex flex-col gap-2'> 
          <input className="border" type='text'
          required
          placeholder='Enter Name here'
          value={Name}
          onChange={(e)=>{
            setName(e.target.value)
          }}/>


          <input className="border" type='email'
          required
          placeholder='Enter your E-mail'
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value)
          }}/>


          <input className="border" type='password'
          required
          placeholder='Enter you password here'
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }}/>


          <input className="border"type='password'
          required
          placeholder='Confirm Password'
          value={confirmPassword}
          onChange={(e)=>{
            setconfirmPassword(e.target.value)
          }}/>

          {error && (
            <p className='text-red-600 font-medium text-base text-center'>{error}</p>
          )}
          <button className='text-xl  text-white px-4 py-2 rounded bg-emerald-600 font-semibold'
          onChange={(e)=>{
            console.log(e.target.value)
          }}>Submit</button>
        </form>

        

      

      <ToastContainer>
         </ToastContainer>

    </div>
    

    <div className='h-screen flex items-center justify-center'>
      <h2 >Users List</h2>

      {users.map((user) => ( //loops through users array , map creates ui for each user
        <div key={user._id} className='text-white'> 
          <p>
            <b>{user.Name}</b> — {user.email}
          </p>
        </div>
      ))}
      </div>
    </div>
  );

 
    
}


export default App;*/
