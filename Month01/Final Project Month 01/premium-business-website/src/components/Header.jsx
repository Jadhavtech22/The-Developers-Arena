import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header(){
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur border-b shadow-sm z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-extrabold text-blue-600">JadhavTech</Link>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <NavLink to="/" end className={({isActive})=>isActive?"text-blue-600":"hover:text-blue-500"}>Home</NavLink>
          <NavLink to="/services" className={({isActive})=>isActive?"text-blue-600":"hover:text-blue-500"}>Services</NavLink>
          <NavLink to="/about" className={({isActive})=>isActive?"text-blue-600":"hover:text-blue-500"}>About</NavLink>
          <NavLink to="/contact" className={({isActive})=>isActive?"text-blue-600":"hover:text-blue-500"}>Contact</NavLink>
        </nav>

        <button className="md:hidden text-3xl">☰</button>
      </div>
    </header>
  )
}
