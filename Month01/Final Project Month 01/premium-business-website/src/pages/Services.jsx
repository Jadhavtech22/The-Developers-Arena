import React from 'react'
import ServicesPreview from '../sections/ServicesPreview'

export default function Services(){
  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Services</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">We offer end-to-end solutions from design to deployment — everything your business needs online.</p>

      <ServicesPreview />
    </div>
  )
}
