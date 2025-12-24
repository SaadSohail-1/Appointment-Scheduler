import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
    const user = useSelector(state => state.auth.user)

    const isAdmin = user?.role === 'admin'
  
    return isAdmin ? <Outlet /> : <Navigate to={"/"} replace />
}

export default ProtectedRoute
