import { motion } from 'framer-motion'

export default function ConfiguratorWidget({onSave, summary}){
  return (
    <motion.aside initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="sticky top-20 p-4 border rounded bg-cream">
      <h4 className="font-semibold mb-2">Your Garage</h4>
      {summary ? (
        <div>
          <p className="text-sm">{summary.model} • {summary.color}</p>
          <p className="font-bold mt-2">₹{summary.estimated}</p>
        </div>
      ) : <p className="text-sm text-gray-700">No saved config</p>}
      <button onClick={onSave} className="mt-3 px-3 py-2 rounded btn-re">Save to Garage</button>
    </motion.aside>
  )
}