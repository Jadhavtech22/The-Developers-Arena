import React, { useState } from 'react'

export default function ContactForm(){
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try{
      // Replace with your deployed Google Apps Script web app URL or any API endpoint
      const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
      const res = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if(!res.ok) throw new Error('Network response was not ok')
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', message: '' })
    }catch(err){
      setStatus('error')
      console.error(err)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <input name="name" value={form.name} onChange={handleChange} required placeholder="Name" className="w-full px-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"/>
      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email" className="w-full px-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"/>
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full px-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"/>
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className="w-full px-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none h-36"/>
      <div className="flex items-center gap-3">
        <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">Send Message</button>
        {status === 'sending' && <span className="text-sm">Sending...</span>}
        {status === 'sent' && <span className="text-sm text-green-600">Sent ✅</span>}
        {status === 'error' && <span className="text-sm text-red-600">Error. Try later.</span>}
      </div>
    </form>
  )
}
