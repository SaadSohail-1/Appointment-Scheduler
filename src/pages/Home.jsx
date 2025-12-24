import React from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, ShieldCheck, ArrowRight } from 'lucide-react' // Use icons if you installed them, or just text

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      
      {/* HERO SECTION */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Scheduling made <span className="text-blue-600">effortless.</span>
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          Slotly is the modern appointment management system for independent healthcare providers. 
          Set your hours, let clients book, and never worry about double-bookings again.
        </p>
      </div>

      {/* ACTION CARDS */}
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Client Card */}
        <div className="group bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col items-center">
            <div className="bg-blue-50 p-4 rounded-full mb-4 group-hover:bg-blue-100 transition">
              {/* If you don't have lucide-react, just remove this Icon */}
              <CalendarDays className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">I want to Book</h2>
            <p className="text-slate-500 mb-6">Find an available slot and book your appointment in seconds.</p>
            <Link to="/client" className="flex items-center gap-2 text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                Book Now <ArrowRight size={18} />
            </Link>
        </div>

        {/* Admin Card */}
        <div className="group bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col items-center">
            <div className="bg-white p-4 rounded-full mb-4 shadow-sm">
               <ShieldCheck className="w-8 h-8 text-slate-700" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">I am a Provider</h2>
            <p className="text-slate-500 mb-6">Manage your availability, view bookings, and configure settings.</p>
            <Link to="/admin" className="flex items-center gap-2 text-slate-700 font-semibold group-hover:translate-x-1 transition-transform">
                Go to Dashboard <ArrowRight size={18} />
            </Link>
        </div>

      </div>
    </div>
  )
}

export default Home