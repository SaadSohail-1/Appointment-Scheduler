import { configureStore } from "@reduxjs/toolkit";

//import slices from their specific features
import schedulerReducer from '@/features/scheduler/schedulerSlice'
import authReducer from '@/features/auth/authSlice'

export const store = configureStore({
    reducer: {
        scheduler: schedulerReducer,
        auth: authReducer
    }
})