import {format, addMinutes, parse, isBefore} from 'date-fns'

export const generateTimeSlots = (start, end, duration) => {
    //examples start = 9:00, end = 17:00, duration = 30
    const startTime = parse(start, "HH:mm", new Date())
    const endTime = parse(end, "HH:mm", new Date())

    const slots = []

    let current = startTime

    while (isBefore(current, endTime)){
        slots.push(format(current, "HH:mm"))
        current = addMinutes(current, duration)
    }
    return slots
}