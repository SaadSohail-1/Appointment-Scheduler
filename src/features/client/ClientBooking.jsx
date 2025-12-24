import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { generateTimeSlots } from '@/features/scheduler/schedulerUtils'
import { addBooking } from '@/features/scheduler/schedulerSlice'

function ClientBooking() {

    const dispatch = useDispatch()
    const [selectedDate, setSelectedDate] = useState('')
    const [selectedTime, setSelectedTime] = useState('')

    const config = useSelector(state => state.scheduler.config)
    const bookings = useSelector(state => state.scheduler.bookings)

    const slots = generateTimeSlots(config.start, config.end, config.duration)
    const canSave = Boolean(selectedDate) && Boolean(selectedTime)
    const handleSubmit = e => {
        e.preventDefault()
        dispatch(addBooking({date: selectedDate, time: selectedTime}))
        alert("Saved!")
    }
    
    const handleChange = e => {
        e.preventDefault()
        setSelectedDate(e.target.value)
    }

    const handleSelect = e => {
        setSelectedTime(e.target.value)
    }

  return (
    <div className='mt-12 flex flex-col items-center justify-center'>
      <div className='max-w-3xl mx-auto'>
        <h1 className='text-4xl text-center font-extrabold'>Book An Appointment</h1>
      </div>
      <form onSubmit={handleSubmit} className='flex flex-col max-w-3xl mx-auto gap-5'>
        <div className='flex gap-5 items-center'>
            <label className='text-lg font-semibold'>Select Date</label>
            <input 
            name='date'
            type="date"
            className='border p-2 rounded'
            value={selectedDate}
            onChange={handleChange}
            />
        </div>
        <div className='flex gap-5 p-3 flex-wrap'>
            {slots.map(slot =>(
                <button 
                key={slot}
                type='button'
                name='time'
                value={slot}
                disabled= {bookings[selectedDate]?.includes(slot)}
                className={`p-2 rounded-lg text-lg 
                    ${bookings[selectedDate]?.includes(slot) ? "bg-gray-400" : "bg-green-500"} 
                    ${selectedTime === slot ? "bg-green-700 text-white font-semibold -translate-y-1 transition-transform" : "bg-green-500"} `}
                onClick={handleSelect}
                >{slot}</button>
            ))}
        </div>
        <div className='border max-w-3xl shadow-lg flex flex-col p-10 gap-5'>
            <h1 className='text-center text-xl font-bold'>Booking Details</h1>
            <label className='font-semibold'>Appointment Date : {selectedDate || "Null"}</label>
            <label className='font-semibold'>Appointment Time : {selectedTime || "Null"}</label>
        </div>
        <button
        type='submit' 
        className={`${canSave ? 'bg-blue-600' : 'bg-gray-400'} mx-auto text-white p-4 rounded-xl`}
        disabled= {!canSave}
        >Book Appointment</button>
      </form>
    </div>
  )
}

export default ClientBooking
