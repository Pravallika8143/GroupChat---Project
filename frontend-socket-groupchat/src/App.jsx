import React, { useEffect } from 'react'
import { socket } from './main';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loadUsers } from './chatSlice';
function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    let uname = window.localStorage.getItem('username')
    let username = uname?uname:prompt("Enter your name");
    window.localStorage.setItem('username',username)
    socket.emit("Message Received",{message:"joined",username})
  },[])
  socket.on("Message Received",(msg) => {
    console.log(msg);
    dispatch(loadUsers(msg.users));
  });
  socket.on("personalmessage",function(msg){
    console.log("Message:",msg);
  })
  return (
    <div style={{padding:"1%"}}>
      <h1>{window.localStorage.getItem("username")?.toUpperCase()} React Client App</h1>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  )
}

export default App