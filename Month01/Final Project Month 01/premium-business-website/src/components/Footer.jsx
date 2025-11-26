import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-6 py-14 grid md:grid-cols-3 gap-12">

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">JadhavTech</h3>
          <p className="text-sm opacity-80">
            We build modern websites for small and medium businesses.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/services" className="hover:text-white">Services</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm opacity-80">jadhavtech22@gmail.com</p>
          <div className="mt-4 flex gap-3">
            <a className="text-gray-400 hover:text-white">Twitter</a>
            <a className="text-gray-400 hover:text-white">LinkedIn</a>
            <a className="text-gray-400 hover:text-white">GitHub</a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs opacity-70">
        © {new Date().getFullYear()} JadhavTech — All rights reserved.
      </div>
    </footer>
  )
}
