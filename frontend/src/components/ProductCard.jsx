import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { toast } from 'react-hot-toast'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!product.sizes || product.sizes.length === 0) {
      toast.error('المنتج غير متوفر')
      return
    }

    const defaultSize = product.sizes[0].size
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : 'default'
    
    addToCart(product, defaultSize, defaultColor, 1)
    toast.success('تم إضافة المنتج إلى السلة')
  }

  const finalPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer"
      >
        <div className="relative overflow-hidden">
          <img
            src={product.images[0] || '/placeholder-shoe.jpg'}
            alt={product.nameAr}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
              -{product.discount}%
            </div>
          )}
          {product.newArrival && (
            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-bold">
              جديد
            </div>
          )}
          <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white p-2 rounded-full shadow-lg"
              onClick={handleAddToCart}
            >
              <FiShoppingCart className="text-primary-600" />
            </motion.button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">{product.brand?.nameAr || product.brand?.name}</p>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.nameAr}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 space-x-reverse">
              {product.discount > 0 && (
                <span className="text-sm text-gray-500 line-through">
                  {product.price.toFixed(2)} ج.م
                </span>
              )}
              <span className="text-lg font-bold text-primary-600">
                {finalPrice.toFixed(2)} ج.م
              </span>
            </div>
            {product.rating > 0 && (
              <div className="flex items-center space-x-1 space-x-reverse">
                <span className="text-yellow-500">⭐</span>
                <span className="text-sm text-gray-600">{product.rating.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

export default ProductCard

