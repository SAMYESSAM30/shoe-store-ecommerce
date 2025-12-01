import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

const testimonials = [
  {
    id: 1,
    name: 'سلمى',
    text: 'اشتريت من عندهم شوز لجوزي وكنت محتاجاه في نفس اليوم وجبهولي في نفس اليوم وعملولي باكدج مخصوص as a gift. شكرا ليكم جدا علي ذوقكم❤️',
    rating: 5
  },
  {
    id: 2,
    name: 'مالك عمرو',
    text: 'طلبت منهم Mcqueen جامدة جدا اتصدمت من الكواليتي والبوكس بتاعتها بالضمان بكل حاجة جامدين والله',
    rating: 5
  },
  {
    id: 3,
    name: 'أحمد عصام',
    text: 'مبسوط جدا بالكوتشي وبخدمة العملاء وانشاء الله مش هيكون اول تعامل❤️❤️',
    rating: 5
  },
  {
    id: 4,
    name: 'سامي البان',
    text: 'الناس دي محترمة جدا كنت متخوف من التجربة بحكم تجارب الاونلاين السيئة بس ماشاء الله ذوق جدا وعندهم احترافية عالية',
    rating: 5
  },
  {
    id: 5,
    name: 'أحمد علاء',
    text: 'Gbt menhom 5 kotshyat😅 3ashan dakhl 3l gawaz w helwen btre2a mor3ba. THANKYOU So much',
    rating: 5
  },
  {
    id: 6,
    name: 'عمرو صلاح',
    text: 'احب اشكر البنت اللي أكدت عليا الاوردر وفضلت تشرحلي كل سنيكر مميزاته ايه من غير اي ملل💖',
    rating: 5
  }
]

const Testimonials = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
        >
          لماذا يحبنا عملاؤنا
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-yellow-400 fill-current" size={18} />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.text}</p>
              <p className="font-semibold text-gray-900">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

