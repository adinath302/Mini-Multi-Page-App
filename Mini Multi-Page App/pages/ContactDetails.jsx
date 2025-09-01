import React from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const ContactDetails = () => {  // Componnent to use dycamic routing 
    const { id } = useParams();  // Hook to get the dynamic part of the url
    const navigate = useNavigate(); // hook to navigate programmatically "go back ,forward "
    return (
        <>
            <div>Contact Details for {id}</div>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </>
    )
}

export default ContactDetails;