import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Star, Shield, Clock, Users, CheckCircle, Phone, Mail, MapPin, Download } from 'lucide-react';
import logoImage from 'figma:asset/4699c7d014558fe1985e74f685f52eb38196a821.png';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const services = [
    {
      icon: '⏰',
      title: 'جليسة بالساعة',
      description: 'جليسة أطفال محترفة تأتي إلى منزلك حسب الحاجة',
      price: 'من 15 ريال/ساعة',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '☀️',
      title: 'رعاية يومية',
      description: 'رعاية كاملة لأطفالك طوال اليوم مع أنشطة تعليمية',
      price: 'من 150 ريال/يوم',
      gradient: 'from-blue-400 to-blue-500'
    },
    {
      icon: '🌙',
      title: 'رعاية ليلية',
      description: 'رعاية آمنة لأطفالك خلال الليل حتى تستريح',
      price: 'من 200 ريال/ليلة',
      gradient: 'from-purple-400 to-purple-500'
    },
    {
      icon: '🎯',
      title: 'رعاية خاصة',
      description: 'رعاية متخصصة للأطفال ذوي الاحتياجات الخاصة',
      price: 'من 120 ريال/ساعة',
      gradient: 'from-teal-400 to-teal-500'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'جليسات معتمدات',
      description: 'جميع جليساتنا مدربات ومعتمدات مع فحص جنائي شامل'
    },
    {
      icon: Clock,
      title: 'متاح على مدار الساعة',
      description: 'خدمة متاحة 24/7 لتلبية احتياجاتك في أي وقت'
    },
    {
      icon: Star,
      title: 'تقييمات عالية',
      description: 'أكثر من 10,000 عميل راضٍ بتقييم 4.9 نجوم'
    },
    {
      icon: Users,
      title: 'فريق محترف',
      description: 'جليسات بخبرة واسعة في رعاية الأطفال من جميع الأعمار'
    }
  ];

  const steps = [
    {
      number: '1',
      title: 'اختر الخدمة',
      description: 'حدد نوع الرعاية المناسبة لاحتياجاتك'
    },
    {
      number: '2',
      title: 'احجز موعدك',
      description: 'اختر التاريخ والوقت والمكان المناسب'
    },
    {
      number: '3',
      title: 'احصل على الخدمة',
      description: 'جليسة معتمدة ستصل في الوقت المحدد'
    }
  ];

  const testimonials = [
    {
      name: 'سارة أحمد',
      rating: 5,
      text: 'خدمة رائعة! الجليسة كانت محترفة جداً ومهتمة بأطفالي. أنصح بشدة.',
      avatar: '👩'
    },
    {
      name: 'محمد العتيبي',
      rating: 5,
      text: 'تطبيق سهل الاستخدام وخدمة ممتازة. الجليسات مدربات وموثوقات.',
      avatar: '👨'
    },
    {
      name: 'نورة السالم',
      rating: 5,
      text: 'أشعر بالاطمئنان عندما أترك أطفالي مع جليسات سراج برو. شكراً لكم!',
      avatar: '👩‍🦱'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-sm sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="Siraj Pro Logo" 
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
            >
              ابدأ الآن
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl mb-6"
            >
              أطفالك في أيدٍ أمينة
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto"
            >
              احجز جليسة أطفال معتمدة ومدربة في دقائق. خدمة موثوقة وآمنة على مدار الساعة
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button
                onClick={onGetStarted}
                className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg hover:shadow-2xl transition-all transform hover:scale-105"
              >
                احجز جليسة الآن
              </button>
              <a
                href="#services"
                className="text-white border-2 border-white px-8 py-4 rounded-full text-lg hover:bg-white hover:text-blue-600 transition-all"
              >
                تعرف على خدماتنا
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex flex-wrap gap-8 justify-center text-sm"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>جليسات معتمدات</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>متاح 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>دفع آمن</span>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-white opacity-75" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-gray-800 mb-4">لماذا سراج برو؟</h2>
            <p className="text-gray-600 text-lg">نوفر لك أفضل تجربة في رعاية أطفالك</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-gray-800 mb-4">خدماتنا</h2>
            <p className="text-gray-600 text-lg">اختر الخدمة المناسبة لاحتياجاتك</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`bg-gradient-to-br ${service.gradient} text-white rounded-2xl p-6 shadow-lg cursor-pointer`}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl mb-2">{service.title}</h3>
                <p className="text-sm text-white/90 mb-4">{service.description}</p>
                <p className="text-lg">{service.price}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-4 rounded-full text-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              احجز الآن
            </button>
          </motion.div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-gray-800 mb-4">كيف يعمل؟</h2>
            <p className="text-gray-600 text-lg">ثلاث خطوات بسيطة للحصول على الخدمة</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-xl text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-full w-8 h-0.5 bg-blue-300 transform -translate-y-1/2"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-gray-800 mb-4">ماذا يقول عملاؤنا</h2>
            <p className="text-gray-600 text-lg">آراء حقيقية من عملاء راضين</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">{testimonials[activeTestimonial].avatar}</div>
                <div>
                  <h4 className="text-gray-800 text-xl">{testimonials[activeTestimonial].name}</h4>
                  <div className="flex gap-1">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                "{testimonials[activeTestimonial].text}"
              </p>
            </motion.div>

            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeTestimonial 
                      ? 'bg-blue-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl mb-6">
              جاهز لتجربة أفضل خدمة رعاية أطفال؟
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              انضم إلى أكثر من 10,000 عائلة راضية عن خدماتنا
            </p>
            <button
              onClick={onGetStarted}
              className="bg-white text-blue-600 px-12 py-5 rounded-full text-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              ابدأ الآن مجاناً
            </button>
          </motion.div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-gray-800 mb-4">حمل التطبيق الآن</h2>
            <p className="text-gray-600 text-lg">متوفر على جميع الأجهزة</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.a
              href="#"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 flex items-center gap-4 shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                <span className="text-4xl">🍎</span>
              </div>
              <div className="text-right flex-1">
                <p className="text-white/80 text-sm">حمله من</p>
                <p className="text-white text-xl">App Store</p>
              </div>
              <Download className="w-6 h-6 text-white/60" />
            </motion.a>

            <motion.a
              href="#"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 flex items-center gap-4 shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                <span className="text-4xl">🤖</span>
              </div>
              <div className="text-right flex-1">
                <p className="text-white/80 text-sm">حمله من</p>
                <p className="text-white text-xl">Google Play</p>
              </div>
              <Download className="w-6 h-6 text-white/60" />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-8"
          >
            <p className="text-gray-600">أو استخدم تطبيق الويب مباشرة</p>
            <button
              onClick={onGetStarted}
              className="mt-4 text-blue-600 hover:text-blue-700 underline"
            >
              افتح تطبيق الويب
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-gray-800 mb-4">تواصل معنا</h2>
            <p className="text-gray-600 text-lg">نحن هنا لخدمتك على مدار الساعة</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-800 mb-2">الهاتف</h3>
              <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-800 mb-2">البريد الإلكتروني</h3>
              <p className="text-gray-600">info@sirajpro.shop</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-800 mb-2">الموقع</h3>
              <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={logoImage} 
                  alt="Siraj Pro Logo" 
                  className="h-12 w-12 rounded-full object-cover"
                />
              </div>
              <p className="text-gray-400 text-sm">
                منصة موثوقة لخدمات جليسات الأطفال في المملكة العربية السعودية
              </p>
            </div>

            <div>
              <h4 className="text-white mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#services" className="hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#" className="hover:text-white transition-colors">من نحن</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الأسعار</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الوظائف</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-4">الدعم</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">مركز المساعدة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">شروط الخدمة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-4">تابعنا</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span>📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span>📸</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span>🐦</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 سراج برو (Siraj Pro). جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}