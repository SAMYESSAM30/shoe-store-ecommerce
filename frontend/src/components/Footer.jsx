import { Link } from 'react-router-dom'
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto border-t-4 border-primary-600">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-3xl">👟</span>
              <span>متجر الأحذية</span>
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              متجرك المفضل لشراء أحدث صيحات الأحذية بأسعار تنافسية في مصر. جودة عالية وتوصيل سريع.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>✅</span>
              <span>منتجات أصلية 100%</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/products" className="hover:text-white transition">
                  جميع المنتجات
                </Link>
              </li>
              <li>
                <Link to="/products?featured=true" className="hover:text-white transition">
                  المنتجات المميزة
                </Link>
              </li>
              <li>
                <Link to="/products?newArrival=true" className="hover:text-white transition">
                  وصول جديد
                </Link>
              </li>
              <li>
                <Link to="/products?bestSeller=true" className="hover:text-white transition">
                  الأكثر مبيعاً
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">خدمة العملاء</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/profile" className="hover:text-white transition">
                  حسابي
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition">
                  طلباتي
                </Link>
              </li>
              <li className="hover:text-white transition cursor-pointer">
                سياسة الإرجاع
              </li>
              <li className="hover:text-white transition cursor-pointer">
                الشروط والأحكام
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2 space-x-reverse">
                <FiPhone />
                <span>01234567890</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <FiMail />
                <span>info@shoestore.com</span>
              </div>
              <div className="flex items-center space-x-4 space-x-reverse mt-4">
                <a href="#" className="hover:text-white transition">
                  <FiFacebook size={20} />
                </a>
                <a href="#" className="hover:text-white transition">
                  <FiInstagram size={20} />
                </a>
                <a href="#" className="hover:text-white transition">
                  <FiTwitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 متجر الأحذية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

