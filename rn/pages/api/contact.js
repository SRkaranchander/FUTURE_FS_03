import { db } from '../../lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  try {
    const { name, email, message } = req.body
    const docRef = await addDoc(collection(db, 'contacts'), {
      name, email, message, createdAt: serverTimestamp()
    })
    res.status(200).json({ id: docRef.id })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to save' })
  }
}