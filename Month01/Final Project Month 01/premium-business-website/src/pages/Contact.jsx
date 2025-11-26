import React from 'react'
import ContactForm from '../widgets/ContactForm'

export default function Contact(){
  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Contact Us</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-2xl">Need a website or digital marketing services? Send us a message.</p>

      <div className="bg-white p-10 rounded-3xl shadow-xl border max-w-2xl">
        <ContactForm />
      </div>
    </div>
  )
}
