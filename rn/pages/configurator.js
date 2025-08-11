import Head from 'next/head'
import { useEffect, useState } from 'react'
import ConfiguratorWidget from '../components/ConfiguratorWidget'
import BookingModal from '../components/BookingModal'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { motion } from 'framer-motion'

const basePrices = { 'classic-350': 160000, 'continental-gt': 195000, 'hunter-350': 150000 }

export default function Configurator(){
  const [model, setModel] = useState('classic-350')
  const [color, setColor] = useState('Crimson Red')
  const [seat, setSeat] = useState('Standard')
  const [extras, setExtras] = useState({ panniers: false, crashGuards: false })
  const [estimated, setEstimated] = useState(0)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingDetails, setBookingDetails] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', date: '', location: '' })

  useEffect(() => {
    let price = basePrices[model] || 0
    if (color === 'Metallic Bronze') price += 5000
    if (seat === 'Premium') price += 3500
    if (extras.panniers) price += 7000
    if (extras.crashGuards) price += 2000
    setEstimated(price)
  }, [model, color, seat, extras])

  function saveToGarage(){
    const cfg = { model, color, seat, extras, estimated, savedAt: new Date().toISOString() }
    localStorage.setItem('re_garage', JSON.stringify(cfg))
    // small UI feedback
    alert('Configuration saved to Garage (localStorage).')
  }

  async function submitBooking(e){
    e.preventDefault()
    const booking = { model, color, seat, extras, estimated, ...form }
    try {
      const docRef = await addDoc(collection(db, 'bookings'), { ...booking, createdAt: serverTimestamp() })
      setBookingDetails({ ...booking, id: docRef.id })
      setBookingOpen(true)
    } catch (err) {
      console.error(err)
      alert('Failed to book. Try again.')
    }
  }

  return (
    <>
      <Head><title>Configure Your Ride • Royal Enfield</title></Head>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <motion.h1 initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} className="text-2xl font-bold mb-4">Configure Your Ride</motion.h1>

          <motion.div layout className="mb-4 p-4 border rounded">
            <label className="block font-medium mb-1">Model</label>
            <select value={model} onChange={e=>setModel(e.target.value)} className="w-full p-2 border rounded">
              <option value="classic-350">Classic 350</option>
              <option value="continental-gt">Continental GT</option>
              <option value="hunter-350">Hunter 350</option>
            </select>
          </motion.div>

          <motion.div layout className="mb-4 p-4 border rounded">
            <label className="block font-medium mb-1">Color</label>
            <select value={color} onChange={e=>setColor(e.target.value)} className="w-full p-2 border rounded">
              <option>Crimson Red</option>
              <option>Metallic Bronze</option>
              <option>Matte Black</option>
            </select>
          </motion.div>

          <motion.div layout className="mb-4 p-4 border rounded">
            <label className="block font-medium mb-1">Seat</label>
            <select value={seat} onChange={e=>setSeat(e.target.value)} className="w-full p-2 border rounded">
              <option>Standard</option>
              <option>Premium</option>
            </select>
          </motion.div>

          <motion.div layout className="mb-4 p-4 border rounded">
            <label className="block font-medium mb-1">Extras</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2"><input type="checkbox" checked={extras.panniers} onChange={e=>setExtras({...extras, panniers: e.target.checked})} /> Panniers</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={extras.crashGuards} onChange={e=>setExtras({...extras, crashGuards: e.target.checked})} /> Crash Guards</label>
            </div>
          </motion.div>

          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="mb-6 p-4 border rounded bg-cream">
            <h3 className="font-semibold">Summary</h3>
            <p>Model: <strong>{model}</strong></p>
            <p>Color: <strong>{color}</strong></p>
            <p>Seat: <strong>{seat}</strong></p>
            <p>Extras: <strong>{extras.panniers ? 'Panniers ' : ''}{extras.crashGuards ? 'Crash Guards' : ''}</strong></p>
            <p className="mt-2 font-bold">Estimated Price: ₹{estimated}</p>
            <div className="mt-3 flex gap-3">
              <button onClick={saveToGarage} className="px-4 py-2 rounded btn-re">Save to Garage</button>
              <a className="px-4 py-2 rounded border border-re" href="#booking-form">Proceed to Booking</a>
            </div>
          </motion.div>

          <motion.form id="booking-form" onSubmit={submitBooking} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 border rounded">
            <h4 className="font-semibold mb-3">Book a Test Ride</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input required placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="p-2 border rounded" />
              <input required placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} className="p-2 border rounded" />
              <input required type="date" value={form.date} onChange={e=>setForm({...form, date: e.target.value})} className="p-2 border rounded" />
              <input required placeholder="Showroom / City" value={form.location} onChange={e=>setForm({...form, location: e.target.value})} className="p-2 border rounded" />
            </div>
            <div className="mt-3 flex gap-3">
              <button type="submit" className="px-4 py-2 rounded btn-re">Confirm Booking</button>
              <button type="button" onClick={()=>{ setForm({ name:'', email:'', date:'', location:'' }) }} className="px-4 py-2 rounded border">Reset</button>
            </div>
          </motion.form>

        </div>

        <div>
          <ConfiguratorWidget onSave={saveToGarage} summary={{ model, color, estimated }} />

          <div className="mt-6 p-4 border rounded">
            <h4 className="font-semibold mb-2">Facilities</h4>
            <ul className="list-disc ml-6 text-sm text-gray-700">
              <li>Service appointments</li>
              <li>Genuine accessories & spares</li>
              <li>Community rides & events</li>
            </ul>
          </div>
        </div>
      </div>

      <BookingModal open={bookingOpen} onClose={()=>setBookingOpen(false)} booking={bookingDetails || { model:'', date:'', location:'', email:'' }} />
    </>
  )
}