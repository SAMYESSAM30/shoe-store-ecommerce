import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const BrandCard = ({ brand }) => {
  return (
    <Link to={`/products?brand=${brand._id}`}>
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="bg-white rounded-lg shadow-md p-4 flex items-center justify-center h-24 cursor-pointer"
      >
        {brand.logo ? (
          <img
            src={brand.logo}
            alt={brand.nameAr}
            className="max-w-full max-h-full object-contain"
          />
        ) : (
          <span className="font-semibold text-gray-700">{brand.nameAr}</span>
        )}
      </motion.div>
    </Link>
  )
}

export default BrandCard

