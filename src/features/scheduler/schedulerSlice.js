import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    config:{
        start: "11:00",
        end: "17:00",
        duration: 30
    },
    bookings: {}   // {"2025-12-25" : ["9:00", "10:30"]}
}

export const schedulerSlice = createSlice({
    name: "scheduler",
    initialState,
    reducers:{
        updateConfig: (state, action) => {
            // const newConfig = action.payload
            // Object.assign(state.config, newConfig)
            state.config = {...state.config, ...action.payload}
        },
        addBooking: (state, action) => {
            const {date, time} = action.payload
            if (state.bookings[date]){
                if(state.bookings[date].includes(time)){
                    return
                }
                state.bookings[date].push(time)
            } else{
                state.bookings[date] = [time]
            }
        }
    }
})

export const {updateConfig, addBooking} = schedulerSlice.actions
export default schedulerSlice.reducer