import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='p-3'>
      <Link to="/groupchat" style={{textDecoration: 'none', color:'blue', padding:'5%', fontWeight:"bold"}}>Group Chat</Link>
    </div>
  )
}

export default Navbar;