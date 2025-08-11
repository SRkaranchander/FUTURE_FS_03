import { useRouter } from 'next/router'
import Head from 'next/head'
import { motion } from 'framer-motion'

const productData = {
  'classic-350': { id: 'classic-350', name: 'Classic 350', price: 160000, image: '/assets/product-classic.jpg', description: 'Iconic single-cylinder roadster.', specs: { torque: '27 Nm', cc: '350 cc', mileage: '35 kmpl' } },
  'continental-gt': { id: 'continental-gt', name: 'Continental GT', price: 195000, image: '/assets/product-continental.jpg', description: 'Café racer inspired.', specs: { torque: '30 Nm', cc: '535 cc', mileage: '30 kmpl' } },
  'hunter-350': { id: 'hunter-350', name: 'Hunter 350', price: 150000, image: '/assets/product-hunter.jpg', description: 'Urban performance and agility.', specs: { torque: '38 Nm', cc: '350 cc', mileage: '40 kmpl' } }
}

export default function ProductPage(){
  const router = useRouter()
  const { id } = router.query
  const product = productData[id]
  if (!product) return <p>Loading...</p>

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": [`https://your-domain.com${product.image}`],
    "description": product.description,
    "offers": { "@type": "Offer", "priceCurrency": "INR", "price": product.price }
  }

  return (
    <>
      <Head>
        <title>{product.name} • Royal Enfield</title>
        <meta name="description" content={product.description} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img src={product.image} alt={product.name} className="rounded shadow" />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-reBrown mb-4">₹{product.price}</p>
            <p className="mb-4">{product.description}</p>

            <div className="mb-4">
              <h4 className="font-semibold">Specifications</h4>
              <ul className="list-disc ml-6">
                <li>{product.specs.torque}</li>
                <li>{product.specs.cc}</li>
                <li>{product.specs.mileage}</li>
              </ul>
            </div>

            <a href="/configurator" className="inline-block px-4 py-2 rounded btn-re">Customize & Price</a>
          </div>
        </div>
      </motion.div>
    </>
  )
}