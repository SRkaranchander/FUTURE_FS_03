import Head from 'next/head'
import { useEffect, useState } from 'react'
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Bookings(){
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    async function load(){
      try {
        const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'))
        const snap = await getDocs(q)
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
        setBookings(items)
      } catch (err) { console.error(err) }
      setLoading(false)
    }
    load()
  },[])

  return (
    <>
      <Head><title>My Bookings • Royal Enfield</title></Head>
      <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
      {loading ? <p>Loading...</p> : (
        <div className="space-y-4">
          {bookings.length===0 && <p>No bookings yet.</p>}
          {bookings.map(b=> (
            <div key={b.id} className="p-4 border rounded">
              <h4 className="font-semibold">{b.model} — {b.location}</h4>
              <p className="text-sm text-gray-600">{new Date(b.createdAt?.seconds ? b.createdAt.seconds*1000 : Date.now()).toLocaleString()}</p>
              <p className="mt-1">Scheduled: {b.date} • Email: {b.email}</p>
            </div>
          ))}
        </div>
      )}
    </>
  )
}