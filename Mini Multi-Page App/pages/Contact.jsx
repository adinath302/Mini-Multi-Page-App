import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {

  return (
    <div>
      <h1>Contact</h1>
      <ul>
        <li><Link to="/Contact/1">Product 1</Link></li>
        <li><Link to="/Contact/2">Product 2</Link></li>
      </ul>
    </div>
  )
}

export default Contact;