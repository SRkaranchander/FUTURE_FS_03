import Head from 'next/head'
import ProductCard from '../components/ProductCard'

const products = [
  { id: 'classic-350', name: 'Classic 350', price: 160000, image: '/assets/product-classic.jpg', description: 'Iconic single-cylinder roadster.' },
  { id: 'continental-gt', name: 'Continental GT', price: 195000, image: '/assets/product-continental.jpg', description: 'Café racer inspired.' },
  { id: 'hunter-350', name: 'Hunter 350', price: 150000, image: '/assets/product-hunter.jpg', description: 'Urban performance and agility.' },
  { id: 'himalayan', name: 'Himalayan', price: 220000, image: '/assets/product-himalayan.jpg', description: 'Adventure touring with off-road capability.' },
  { id: 'interceptor-650', name: 'Interceptor 650', price: 300000, image: '/assets/product-interceptor.jpg', description: 'Retro roadster with a parallel-twin engine.' }
]

export default function Products(){
  return (
    <>
      <Head><title>Models • Royal Enfield</title></Head>
      <h1 className="text-2xl font-bold mb-4">All Models</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  )
}