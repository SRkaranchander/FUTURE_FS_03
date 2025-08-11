import { motion } from 'framer-motion'

export default function Hero({title='Built for the Long Ride', subtitle='Classic soul. Modern engineering.'}) {
  return (
    <motion.section initial={{ opacity:0, y: 12 }} animate={{ opacity:1, y:0 }} transition={{ duration: 0.6 }} className="hero-bg rounded-lg p-6 mb-8 hero-parallax">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-40 items-center">
        <div>
          <h1 className="h-hero text-4xl md:text-5xl font-bold text-re mb-3">{title}</h1>
          <p className="text-lg text-reBrown mb-4">{subtitle}</p>
          <div className="flex gap-3">
            <a href="/products" className="btn-re">Explore Models</a>
            <a href="/configurator" className="px-5 py-3 rounded border border-bronze text-bronze">Configure</a>
          </div>
        </div>
        <motion.div whileHover={{ scale: 1.02, y: -6 }} className="rounded overflow-hidden  gap-6">
          <img src="/assets/hero-continental.jpg" alt="Continental GT" className="responsive" />
        </motion.div>
      </div>
    </motion.section>
  )
}