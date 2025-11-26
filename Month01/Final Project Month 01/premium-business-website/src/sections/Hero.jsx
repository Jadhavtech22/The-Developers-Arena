import React from 'react'

export default function Hero(){
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-500 to-cyan-400 text-white p-16 rounded-3xl shadow-2xl my-16">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-25"></div>

      <div className="relative grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg mb-6">Grow Your Business Online</h1>
          <p className="text-lg opacity-90 mb-8 max-w-lg">We create premium websites and digital experiences built to convert visitors into customers.</p>

          <div className="flex gap-5">
            <a href="/services" className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl shadow hover:bg-gray-200 transition">Our Services</a>
            <a href="/contact" className="px-6 py-3 border border-white text-white rounded-xl hover:bg-white/20 transition">Get a Quote</a>
          </div>
        </div>

        <div className="p-8">
          <div className="bg-white/20 backdrop-blur-xl border border-white/40 rounded-2xl p-12 shadow-xl text-center">
            <p className="text-xl font-semibold">Premium • Modern • High-Conversion</p>
            <p className="opacity-80 mt-2 text-sm">Ready-to-use website templates & professional services</p>
          </div>
        </div>
      </div>
    </section>
  )
}
