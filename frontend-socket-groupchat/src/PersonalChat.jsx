import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { socket } from './main'

function PersonalChat() {
    var {socid,uname} = useParams();
    var [newMessage,setNewMessage] = useState('')
    console.log(socid);
    function sendPersonalMessage(){
        socket.emit("personalchat",{socid,uname,ms:newMessage})
    }
  return (
    <div>
        <h2>{uname} PersonalChat</h2>
        <div className=' w-75 border border-2 border-black m-3 p-2 me-5' style={{ height:"250px"}}>
      <div style={{marginLeft:"40%", padding:"1%"}}>
      <input type="text" name="usermessage" id="mymessage" placeholder="Type Message" onChange={(e)=>{
         setNewMessage(e.target.value)
      }}>
      </input>
      <button style={{ marginLeft:"1%"}} onClick={() => {
        sendPersonalMessage()
      }}>Send</button>
      </div>
      </div>
      </div>
  )
}

export default PersonalChat