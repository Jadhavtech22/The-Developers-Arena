import React from 'react'

export default function About(){
  const timeline=[
    {year:'2018', text:'Started as a freelance web designer.'},
    {year:'2020', text:'Expanded to full-service web development.'},
    {year:'2022', text:'Served over 120+ clients across India.'},
    {year:'2024', text:'Introduced branding & marketing services.'}
  ]

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">About Us</h1>
      <p className="text-lg text-gray-600 max-w-2xl mb-12">We help businesses grow online by designing modern, conversion-focused websites and marketing strategies.</p>

      <h2 className="text-3xl font-bold mb-6">Our Journey</h2>

      <div className="space-y-6 max-w-2xl">
        {timeline.map((t,i)=>(
          <div key={i} className="bg-white p-6 rounded-2xl shadow border">
            <h3 className="text-xl font-bold text-blue-600">{t.year}</h3>
            <p className="text-gray-700 mt-1">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
