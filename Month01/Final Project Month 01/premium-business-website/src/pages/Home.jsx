import React from 'react'
import Hero from '../sections/Hero'
import ServicesPreview from '../sections/ServicesPreview'

export default function Home(){
  return (
    <div className="container mx-auto px-6">
      <Hero />
      <ServicesPreview />
    </div>
  )
}
