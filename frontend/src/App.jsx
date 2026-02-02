import {useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import DashboardLayout from "./components/DashboardLayout";
import {BrowserRouter} from "react-router-dom";


function App() {
  // STATES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const[showpassword,setshowPasssword]=useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showconfirmPassword,setshowconfirmpassword]=useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [selectedUser,setselectedUser]=useState(null);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  // controls what to show on page
  // "none" | "list" | "add"
  const [view, setView] = useState("none");
  const [errors, setErrors] = useState({});

  //REGEX
  const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const specialCharRegex = /[!@#$%&*()<>,."]/;

  // FETCH USER
  const fetchUsers = async () => {
    const res = await fetch("http://localhost:3000/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);


  //edit button logic 
  const handleEdit=(user)=>{
    setselectedUser(user);
    setName(user.name);
    setEmail(user.email);
    setPassword(user.password);
    setConfirmPassword(user.confirmPassword);
    setView("edit");
  };

  //remember the user that we have to delete here.
const handleDeleteClick = (user)=>{
  setUserToDelete(user);
  setShowDeleteModal(true);
};

//delete logic(runs only on when the user clicks on confirm)
const confirmDeleteUser=async()=>{
  if (!userToDelete) return;

  await fetch(`http://localhost:3000/users/${userToDelete._id}`,
    {
      method: "Delete",
    });
    toast.success(`${userToDelete.name} deleted successfully`);

    setShowDeleteModal(false);
    setUserToDelete(null);
    fetchUsers();
};

//Cancel Delete
const cancelDelete = () => {
  setShowDeleteModal(false);
  setUserToDelete(null);
};

const createOrUpdateUser = async (e) => {
  e.preventDefault();

  const hasErrors = Object.values(errors).some(
    (err) => err !== null
  );

  if (
    hasErrors ||
    !name ||
    !email ||
    !password ||
    !confirmPassword
  ) {
    toast.error("Please fix all errors");
    return; // ⛔ stop submission
  }

  if (view === "add") {
    await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });
    toast.success("User created");
  }

  if (view === "edit") {
    await fetch(`http://localhost:3000/users/${selectedUser._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });
    toast.success("User updated");
  }

  resetForm();       // 👈 next fix
  setView("list");
  fetchUsers();
};

  //VALIDATIONS
  
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!emailRegex.test(value)) {
      setErrors((prev) => ({ ...prev, email: "Invalid email" }));
    } else {
      setErrors((prev) => ({ ...prev, email: null }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 8) {
      setErrors((prev) => ({
        ...prev,
        password: "Minimum 8 characters required",
      }));
    } else if (!specialCharRegex.test(value)) {
      setErrors((prev) => ({
        ...prev,
        password: "Must contain a special character",
      }));
    } else {
      setErrors((prev) => ({ ...prev, password: null }));
    }
  };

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

  const resetForm = () => {
  setName("");
  setEmail("");
  setPassword("");
  setConfirmPassword("");
  setErrors({});
  setselectedUser(null);
};

  // UI 
  return (
    <>
    <DashboardLayout>
    
      <Navbar setSearch={setSearch} setView={setView} resetForm={resetForm}/>

      <div className="container mt-4">
        {/* SEARCH RESULT */}
        {search !== "" &&
          users
            .filter((u) =>
              u.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((u) => <p key={u.id}>{u.name}</p>)}

        
        {/* USERS LIST */}
        
        {view === "list" && (
          <>
            <h2>Users List</h2>
            {users.map((user) => (
              <UserCard
              key={user.id}
              user={user}
              onEdit={handleEdit}
              onDelete={()=>handleDeleteClick(user)}/>
            
          ))}
          </>
        )}
        
        {(view === "add" ||view==="edit") && (
          <>
            <h2>{view === "add" ? "Create User" : "Edit User"}</h2>

            <form onSubmit={createOrUpdateUser} className="w-50">
              <input
                className="form-control mb-2"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                className="form-control mb-2"
                type="email"
                placeholder="Email"
                value={email}
                onChange={handleEmailChange}
              />
              {errors.email && (
                <small className="text-danger">{errors.email}</small>
              )}

              <div className="password-wrapper">

                <input
                  className="form-control mb-2"
                  placeholder="Password"
                  type={showpassword? "text": "password"}
                  value={password}
                  onChange={handlePasswordChange}  
                 />

            <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setshowPasssword(!showpassword)}>
            {showpassword ? "🙈" : "👁️"}
            </button>


          {errors.password && (
                <small className="text-danger">{errors.password}</small>
              )}
              </div>

            <div className="password-wrapper">
              <input
                className="form-control mb-2"
                placeholder="Confirm Password"
                type={showconfirmPassword? "text": "password"}
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
             />

        <button
          type="button"
            className="btn btn-outline-secondary"
            onClick={() => setshowconfirmpassword(!showconfirmPassword)}>
            {showconfirmPassword ? "🙈" : "👁️"}
        </button>
          {errors.confirmPassword && (
                <small className="text-danger">{errors.confirmPassword}</small>
              )}


            </div>
            
              <button className="btn btn-primary">
        {view === "add" ? "Create" : "Update"}
      </button>
            </form>
          </>
        )}

        {showDeleteModal && (
  <div className="modal fade show d-block" tabIndex="-1">
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">

        <div className="modal-header">
          <h5 className="modal-title">Confirm Delete</h5>
          <button
            type="button"
            className="btn-close"
            onClick={cancelDelete}>
            </button>
        </div>

        <div className="modal-body">
          <p>
            Are you sure you want to delete{" "}
            <strong>{userToDelete?.name}</strong>?
          </p>
        </div>
      

        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={cancelDelete}
          >
            Cancel
          </button>

          <button
            className="btn btn-danger"
            onClick={confirmDeleteUser}
          >
            Confirm
          </button>
        </div>

      </div>
    </div>
  </div>
)}
        <ToastContainer />
      </div>
      </DashboardLayout>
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
