import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="flex items-center justify-between py-4 mb-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 " >
        <Image src="/assets/logo.png" alt="Royal Enfield" width={60} height={48} styles="color:red" />
        <span className="hidden md:inline-block text-sm text-gray-600">Heritage • Craft • Long Rides</span>
      </div>
      <nav className="flex gap-6 items-center ">
        <Link href="/">Home</Link>
        <Link href="/products">Models</Link>
        <Link href="/configurator">Configure</Link>
        <Link href="/bookings">My Bookings</Link>
        <a
          className="px-3 py-1 rounded border border-[#b11226] text-[#b11226] hover:bg-[#b11226] hover:text-white transition-all duration-300"
          href="#book-test-ride"
        >
          Book Test Ride
        </a>
      </nav>
    </motion.header>
  )
}