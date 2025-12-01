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

  const savings = product.discount > 0 
    ? (product.price - finalPrice).toFixed(2)
    : 0

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer border border-gray-100"
      >
        <div className="relative overflow-hidden bg-gray-50">
          <img
            src={product.images[0] || '/placeholder-shoe.jpg'}
            alt={product.nameAr}
            className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.discount > 0 && (
            <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse">
              🔥 -{product.discount}%
            </div>
          )}
          {product.newArrival && (
            <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              جديد
            </div>
          )}
          {product.bestSeller && (
            <div className="absolute top-3 left-3 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              الأكثر مبيعاً
            </div>
          )}
          <div className="absolute bottom-3 left-3 flex space-x-2 space-x-reverse opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white p-3 rounded-full shadow-xl hover:bg-primary-50 transition"
              onClick={handleAddToCart}
            >
              <FiShoppingCart className="text-primary-600" size={20} />
            </motion.button>
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs text-gray-500 mb-1 font-medium uppercase">{product.brand?.nameAr || product.brand?.name}</p>
          <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 text-lg leading-tight">{product.nameAr}</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                {product.discount > 0 ? (
                  <>
                    <span className="text-2xl font-bold text-primary-600">
                      {finalPrice.toFixed(2)} ج.م
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-gray-500 line-through">
                        {product.price.toFixed(2)} ج.م
                      </span>
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-semibold">
                        وفر {savings} ج.م
                      </span>
                    </div>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-primary-600">
                    {finalPrice.toFixed(2)} ج.م
                  </span>
                )}
              </div>
              {product.rating > 0 && (
                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm font-semibold text-gray-700">{product.rating.toFixed(1)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

export default ProductCard

