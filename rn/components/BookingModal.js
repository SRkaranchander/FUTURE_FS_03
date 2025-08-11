import { motion } from 'framer-motion'
import { useEffect } from 'react'
import confetti from 'canvas-confetti'

export default function BookingModal({open, onClose, booking}){
  useEffect(()=>{
    if (open) {
      // small confetti burst
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } })
    }
  }, [open])

  if (!open) return null
  return (
    <div aria-modal="true" role="dialog" className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.95, opacity:0 }} transition={{ duration: 0.35 }} className="bg-white rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold text-re mb-2">Booking Confirmed</h3>
        <p className="text-gray-700">Your {booking.model} test ride is booked for <strong>{booking.date}</strong> at <strong>{booking.location}</strong>.</p>
        <p className="mt-3 text-sm text-gray-600">We sent the details to <strong>{booking.email}</strong>. Please arrive 10 minutes early with ID.</p>

        <div className="mt-5 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded border">Close</button>
          <a href="/bookings" className="px-4 py-2 rounded btn-re">View Bookings</a>
        </div>
      </motion.div>
    </div>
  )
}