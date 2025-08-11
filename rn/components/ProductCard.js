import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ProductCard({product}){
  return (
    <motion.article whileHover={{ scale: 1.02 }} className="card-3d border rounded-lg overflow-hidden shadow-sm">
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover hero-image" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-gray-600 mt-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <strong className="text-re">₹{product.price}</strong>
          <Link href={`/product/${product.id}`} className="px-3 py-1 rounded border border-re text-re">View</Link>
        </div>
      </div>
    </motion.article>
  )
}