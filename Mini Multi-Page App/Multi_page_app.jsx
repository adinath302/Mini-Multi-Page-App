import React from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import ProductsDetails from './pages/ProductsDetails.jsx'
import Contact from './pages/Contact.jsx'
import ContactDetails from './pages/ContactDetails.jsx'
const Multi_page_app = () => {
    return (
        <div className='flex flex-col w-full items-center justify-between p-6'>
            <div className='flex'>
                <div className='flex flex-col'>
                    <h1>Multi-Page App</h1>
                    <p>This is a simple multi-page application using React Router.</p>
                </div>
                {/* this is standard routing in react js */}
                <div className='flex '>
                    <nav className='flex gap-4 cursor-pointer'>
                        <NavLink className={({ isActive }) => isActive ? '!text-pink-500' : 'text-black'} to='/'>Home</NavLink>
                        <NavLink className={({ isActive }) => isActive ? '!text-pink-500' : 'text-black'} to='/About'>About</NavLink>
                        <NavLink className={({ isActive }) => isActive ? '!text-pink-500' : 'text-black'} to='/Products'>Products</NavLink>
                        <NavLink className={({ isActive }) => isActive ? '!text-pink-500' : 'text-black'} to='/Contact'>Contact</NavLink>
                    </nav>
                </div>
            </div>
            <Routes className='flex w-full'>
                <Route path='/' element={<Home />} />
                <Route path='/About' element={<About />} />
                <Route path='/Products' element={<Products />} />
                <Route path='/Products/:productId' element={<ProductsDetails />} />
                <Route path='/Contact' element={<Contact />} />
                <Route path='/Contact/:id' element={<ContactDetails />} />
            </Routes>
        </div>
    )
}

export default Multi_page_app;