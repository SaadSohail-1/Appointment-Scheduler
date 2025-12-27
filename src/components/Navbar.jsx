import React from 'react'
import { NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from '@/features/auth/authSlice'

const links = [
    { name: "Home", path: "/", access: "all"},
    { name: "Book", path: "/client", access: "guest"},
    { name: "Admin", path: "/admin", access: "private"}
]

function Navbar() {

    const dispatch = useDispatch()
    const user = useSelector(state => state.auth.user)

  return (
    <>
    <div className='bg-gray-100 flex justify-between p-7 sticky top-0 z-50 shadow-xl'>
        <div className='ml-32'>
            <div className='font-bold text-blue-700 text-2xl'>Appointment Scheduler</div>
        </div>
        <div className='sm:flex gap-6 mr-32'>
            {links.filter(link => {
                if(link.access === "all") return true
                if(link.access === "guest") return !user //show if NO user
                if(link.access === "private") return user  //show if YES user
            }).map((link) => (
                <NavLink
                    key={link.name}
                    to={link.path}
                    end= {link.path === "/"}
                    className={({isActive}) =>
                    isActive ? "text-blue-600 border-b-2 font-semibold border-blue-700"
                    : "text-gray-700 hover:text-blue-700 transition"   
                    }
                >{link.name}</NavLink>
                ))}
                <button
                onClick={() => user ? dispatch(logout()) : dispatch(login())}
                className='text-xs bg-slate-800 text-white px-3 py-1 rounded uppercase font-bold tracking-wider'>
                    {user ? "Logout Guest" : "Login as Doctor"}
                </button>
        </div>
    </div>
    </>
  )
}

export default Navbar
