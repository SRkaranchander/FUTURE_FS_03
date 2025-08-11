import Head from 'next/head'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import SkeletonCard from '../components/SkeletonCard'
import { useEffect, useState } from 'react'

const demoProducts = [
  { id: 'classic-350', name: 'Classic 350', price: 160000, image: '/assets/product-classic.jpg', description: 'Iconic single-cylinder roadster.' },
  { id: 'continental-gt', name: 'Continental GT', price: 195000, image: '/assets/product-continental.jpg', description: 'Café racer inspired.' },
  { id: 'hunter-350', name: 'Hunter 350', price: 150000, image: '/assets/product-hunter.jpg', description: 'Urban performance and agility.' },
  { id: 'himalayan', name: 'Himalayan', price: 220000, image: '/assets/product-himalayan.jpg', description: 'Adventure touring with off-road capability.' },
  { id: 'interceptor-650', name: 'Interceptor 650', price: 300000, image: '/assets/product-interceptor.jpg', description: 'Retro roadster with a parallel-twin engine.' }
]

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', phone: '', model: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Head>
        <title>Royal Enfield • Built for the Long Ride</title>
        <meta
          name="description"
          content="Royal Enfield — Classic soul, modern engineering. Explore models and configure your ride."
        />
      </Head>

      <Hero />

      {/* Featured Models */}
      <section className="px-6 mt-10">
        <h2 className="text-2xl font-semibold mb-4">Featured Models</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? demoProducts.map((_, i) => <SkeletonCard key={i} />)
            : demoProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Heritage Section */}
      <section className="px-6 mt-10">
        <h2 className="text-2xl font-semibold mb-4">Heritage</h2>
        <p className="text-gray-700">
          For over a century, Royal Enfield has crafted motorcycles that
          celebrate the joy of the ride — blending timeless design with modern
          reliability. Explore our history and join the community rides.
        </p>
      </section>

      {/* Book Test Ride Section */}
      <section id="book-test-ride" className="bg-gray-50 py-12 px-6 mt-12">
        <h2 className="text-2xl font-semibold mb-6">Book a Test Ride</h2>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="max-w-lg bg-white p-6 rounded shadow"
          >
            <input
              className="w-full border p-2 mb-4"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              className="w-full border p-2 mb-4"
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              className="w-full border p-2 mb-4"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <select
              className="w-full border p-2 mb-4"
              name="model"
              value={form.model}
              onChange={handleChange}
              required
            >
              <option value="">Select Model</option>
              <option value="classic-350">Classic 350</option>
              <option value="continental-gt">Continental GT</option>
              <option value="hunter-350">Hunter 350</option>
            </select>
            <button
              type="submit"
              className="bg-[#b11226] text-white px-4 py-2 rounded hover:bg-red-800"
            >
              Confirm Booking
            </button>
          </form>
        ) : (
          <div className="bg-green-100 text-green-800 p-6 rounded shadow">
            ✅ Thank you {form.name}! Your test ride for the{' '}
            <strong>{form.model}</strong> has been booked. We’ll contact you at{' '}
            {form.email}.
          </div>
        )}
      </section>
    </>
  )
}
