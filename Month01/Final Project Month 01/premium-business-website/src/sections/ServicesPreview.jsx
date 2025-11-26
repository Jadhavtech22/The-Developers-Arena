import React from 'react'
import { Link } from 'react-router-dom'

const services = [
  {title:'Business Websites', icon:'💼', desc:'High-conversion business websites.'},
  {title:'SEO Optimization', icon:'📈', desc:'Boost your Google ranking fast.'},
  {title:'Digital Marketing', icon:'🚀', desc:'Grow with targeted ad campaigns.'},
  {title:'Brand Design', icon:'🎨', desc:'Logos, color palettes, identity.'},
  {title:'E-Commerce Stores', icon:'🛒', desc:'Sell online with secure payments.'},
  {title:'Content Writing', icon:'✍️', desc:'High-quality SEO content & blogs.'}
]

export default function ServicesPreview(){
  return (
    <section className="my-20">
      <h2 className="text-4xl font-bold text-center mb-14 text-gray-800">Our Core Services</h2>

      <div className="grid md:grid-cols-3 gap-10">
        {services.map((s,i)=>(
          <div key={i} className="bg-white p-10 rounded-3xl shadow-xl border hover:shadow-2xl hover:-translate-y-2 transition transform">
            <div className="text-5xl mb-5">{s.icon}</div>
            <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
            <p className="text-gray-600 mb-6">{s.desc}</p>
            <Link to="/services" className="text-blue-600 font-semibold">Learn more →</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
