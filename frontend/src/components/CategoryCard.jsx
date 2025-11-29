import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/products?category=${category._id}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white rounded-lg shadow-md p-6 text-center cursor-pointer group"
      >
        {category.image ? (
          <img
            src={category.image}
            alt={category.nameAr}
            className="w-20 h-20 mx-auto mb-4 object-contain group-hover:scale-110 transition-transform"
          />
        ) : (
          <div className="w-20 h-20 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center text-4xl">
            👟
          </div>
        )}
        <h3 className="font-semibold text-gray-900">{category.nameAr}</h3>
      </motion.div>
    </Link>
  )
}

export default CategoryCard

