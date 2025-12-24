import React from 'react'
import { Link } from 'react-router-dom'

function ErrorPage() {
  return (
    <div className='flex items-center min-h-screen bg-slate-400'>
      <div className='flex flex-col items-center justify-center p-20 rounded-3xl mx-auto bg-white'>
        <h1 className='p-6 text-3xl font-bold'>Something Went Wrong</h1>
        <Link
        to={"/"}
        className='bg-blue-600 p-5 rounded-xl text-white font-semibold'
        >Go back to Home</Link>
      </div>
    </div>
  )
}

export default ErrorPage
