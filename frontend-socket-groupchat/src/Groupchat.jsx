import React, { useState } from 'react'
import { socket } from './main';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Groupchat() {
   let [messages,setMessages] = useState([]);
   let [newmsg,setNewMsg] = useState("");
   var {users} = useSelector(state => state.chatR);
   console.log("chatR::",{users})
   socket.on("Message Received",(msg) => {
      console.log(msg);
      setMessages([...messages,msg]);
   });
function sendMessage() {
  socket.emit("Message Received", {
    message:newmsg,username:window.localStorage.getItem("username")
  });
}

  return (
    <div className='d-flex'>
      <div className=' w-75 border border-2 border-black m-3 p-2 me-5'>
      <h1 style={{marginLeft:"40%", padding:"1%"}}>Groupchat</h1>
      <div className='w-75 m-3' style={{ height:"250px"}}>
        <ul style={{listStyle:'none',}}>
          {
            messages.map(({message,username}) => {
              return <li>
                    <span>
                        <b>{username}</b>&nbsp;&nbsp;
                          {message}
                    </span>
                  </li>
              }
            )
          }
        </ul>
      </div>
      <div style={{marginLeft:"40%", padding:"1%"}}>
      <input type="text" name="usermessage" id="mymessage" placeholder="Type Message" onChange={(e) => {
        setNewMsg(e.target.value)
      }}>
      </input>
      <button style={{ marginLeft:"1%"}} onClick={() => {sendMessage()}}>Send</button>
      </div>
    </div>
    <div className=' w-25 m-3 p-2 border border-2 border-black'>
         <h1>Users</h1>
         <ul>
            {
            Object.entries(users).map((user)=>{
              return <li style={{textDecoration: 'none', color:'black', padding:'5%', fontWeight:"bold"}}>
                <Link to={`/personalchat/${user[0]}/${user[1]}`}>{user[1]}</Link>
              </li>
            })
            } 
         </ul>
    </div>
  </div>
  )
}

export default Groupchat;