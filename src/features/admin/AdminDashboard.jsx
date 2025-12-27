import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { generateTimeSlots } from '@/features/scheduler/schedulerUtils'
import { updateConfig } from '../scheduler/schedulerSlice'

function AdminDashboard() {
    
    const config = useSelector(state => state.scheduler.config)
    const bookings = useSelector(state => state.scheduler.bookings)
    const bookingsList = Object.entries(bookings)

    const [formData, setFormData] = useState({
        start: config.start,
        end: config.end,
        duration: config.duration
    })
    
    const slots = generateTimeSlots(formData.start, formData.end, formData.duration)
    const dispatch = useDispatch()

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handleSave = (e) => {
        e.preventDefault()
        dispatch(updateConfig(formData))
        alert("Settings Saved!")
    }


    return (
    <div className='max-w-4xl mx-auto p-5'>
      <h1 className='text-2xl font-bold mb-5'>Admin Dashboard</h1>
      <form onSubmit={handleSave} className='bg-white p-6 rounded-lg shadow-md mb-8'>
        <div className='flex gap-5 mb-4'>
            <div className='flex flex-col'>
                <label className='text-sm font-semibold mb-1'>Start Time</label>
                <input 
                type="time"
                name='start'
                value={formData.start}
                className='border p-2 rounded'
                onChange={handleChange}
                />
            </div>
            <div className='flex flex-col'>
                <label>End Time</label>
                <input 
                type="time"
                name='end'
                value={formData.end}
                className='border p-2 rounded'
                onChange={handleChange}
                />
            </div>
            <div className='flex flex-col'>
                <label>Duration (mins)</label>
                <input 
                type="number"
                name='duration'
                value={formData.duration}
                className='border p-2 rounded w-24'
                onChange={handleChange}
                />
            </div>
        </div>
        <button 
        type='submit' 
        className='bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white'>Save Configuration</button>
      </form>
      <div className="bg-gray-50 p-6 rounded-lg">
        <h2 className="font-bold mb-3">Live Preview (Generated Slots):</h2>
        <div className="flex flex-wrap gap-2">
          {slots.map(slot => (
             //production tip: Use proper HTML (button/div), not <ul> for items
             <div key={slot} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-200">
                {slot}
             </div>
          ))}
        </div>
      </div>
      <div className="mt-8 border-t pt-8">
        <h1 className="text-2xl font-bold mb-4 text-slate-800">Upcoming Appointments</h1>
        
        {bookingsList.length === 0 ? (
           <p className="text-gray-500 italic">No appointments booked yet.</p>
        ) : (
           <div className="grid gap-4">
              {bookingsList.map(([date, times]) => (
                 // CARD CONTAINER
                 <div key={date} className="bg-white border shadow-sm rounded-lg p-4 flex justify-between items-center">
                    
                    {/* LEFT: The Date */}
                    <div className="border-r pr-6 min-w-[150px]">
                       <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">Date</span>
                       <div className="text-lg font-bold text-slate-900">{date}</div>
                    </div>

                    <div className="flex-1 flex flex-wrap gap-2 pl-6">
                       {times.map(time => (
                          <span key={time} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-sm font-semibold">
                             {time}
                          </span>
                       ))}
                    </div>

                 </div>
              ))}
           </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard