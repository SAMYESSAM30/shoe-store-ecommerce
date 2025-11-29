import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiShoppingCart, FiHeart, FiStar, FiMinus, FiPlus } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { toast } from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`/api/products/${id}`)
      setProduct(data)
      if (data.sizes && data.sizes.length > 0) {
        setSelectedSize(data.sizes[0].size)
      }
      if (data.colors && data.colors.length > 0) {
        setSelectedColor(data.colors[0])
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('فشل تحميل المنتج')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('يرجى اختيار المقاس')
      return
    }

    if (!product.sizes.find(s => s.size === selectedSize)?.stock) {
      toast.error('هذا المقاس غير متوفر')
      return
    }

    addToCart(product, selectedSize, selectedColor, quantity)
    toast.success('تم إضافة المنتج إلى السلة')
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-500 text-lg">المنتج غير موجود</p>
      </div>
    )
  }

  const finalPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price

  const selectedSizeStock = product.sizes.find(s => s.size === selectedSize)?.stock || 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-4"
          >
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.nameAr}
              className="w-full h-96 object-cover rounded-lg"
            />
          </motion.div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <motion.img
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  src={image}
                  alt={`${product.nameAr} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${
                    selectedImage === index ? 'border-primary-600' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="mb-4">
            <p className="text-primary-600 font-semibold">{product.brand?.nameAr || product.brand?.name}</p>
            <h1 className="text-3xl font-bold mb-2">{product.nameAr}</h1>
            {product.rating > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={i < Math.floor(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.rating.toFixed(1)} ({product.numReviews} تقييم)
                </span>
              </div>
            )}
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-4 mb-4">
              {product.discount > 0 && (
                <span className="text-xl text-gray-500 line-through">
                  {product.price.toFixed(2)} ج.م
                </span>
              )}
              <span className="text-3xl font-bold text-primary-600">
                {finalPrice.toFixed(2)} ج.م
              </span>
              {product.discount > 0 && (
                <span className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold">
                  خصم {product.discount}%
                </span>
              )}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed">{product.descriptionAr}</p>
          </div>

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">المقاس</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sizeObj) => (
                  <button
                    key={sizeObj.size}
                    onClick={() => setSelectedSize(sizeObj.size)}
                    disabled={sizeObj.stock === 0}
                    className={`px-4 py-2 border-2 rounded-lg font-semibold transition ${
                      selectedSize === sizeObj.size
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-primary-300'
                    } ${
                      sizeObj.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {sizeObj.size} {sizeObj.stock === 0 && '(غير متوفر)'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">اللون</label>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border-2 rounded-lg font-semibold transition ${
                      selectedColor === color
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">الكمية</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="p-2 border rounded-lg hover:bg-gray-100"
              >
                <FiMinus />
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => {
                  const maxQty = selectedSizeStock || 0
                  setQuantity(q => Math.min(maxQty, q + 1))
                }}
                className="p-2 border rounded-lg hover:bg-gray-100"
              >
                <FiPlus />
              </button>
              <span className="text-gray-600">متوفر: {selectedSizeStock}</span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="flex gap-4 mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              disabled={selectedSizeStock === 0}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiShoppingCart />
              أضف إلى السلة
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg font-semibold hover:bg-primary-50"
            >
              <FiHeart />
            </motion.button>
          </div>

          {/* Product Details */}
          <div className="border-t pt-6">
            <h3 className="font-semibold mb-2">تفاصيل المنتج</h3>
            <ul className="space-y-2 text-gray-600">
              <li>الفئة: {product.category?.nameAr || product.category?.name}</li>
              <li>العلامة التجارية: {product.brand?.nameAr || product.brand?.name}</li>
              <li>النوع: {
                product.gender === 'men' ? 'رجالي' :
                product.gender === 'women' ? 'نسائي' :
                product.gender === 'kids' ? 'أطفال' : 'للجنسين'
              }</li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-bold mb-6">التقييمات</h2>
          <div className="space-y-4">
            {product.reviews.map((review, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{review.user?.name || 'مستخدم'}</span>
                </div>
                {review.comment && <p className="text-gray-700">{review.comment}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail

