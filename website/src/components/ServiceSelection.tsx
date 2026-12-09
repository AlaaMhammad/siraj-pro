import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'hourly' as ServiceType,
      name: 'جليسة بالساعة',
      description: 'رعاية الأطفال لساعات محددة حسب حاجتك',
      icon: '⏰',
      price: 'من 15 ريال/ساعة',
      color: 'from-blue-500 to-cyan-500',
      features: ['جليسات مدربات', 'فحص جنائي', 'تأمين شامل', 'تقييمات موثقة']
    },
    {
      id: 'daily' as ServiceType,
      name: 'رعاية يومية',
      icon: '☀️',
      description: 'رعاية كاملة لطفلك طوال اليوم',
      price: 'من 180 ريال/يوم',
      color: 'from-sky-400 to-blue-500',
      features: ['رعاية 8-10 ساعات', 'أنشطة تعليمية', 'وجبات صحية', 'تقارير يومية']
    },
    {
      id: 'overnight' as ServiceType,
      name: 'رعاية ليلية',
      icon: '🌙',
      description: 'رعاية ليلية آمنة لأطفالك',
      price: 'من 220 ريال/ليلة',
      color: 'from-indigo-400 to-blue-500',
      features: ['رعاية ليلية كاملة', 'جليسات متخصصات', 'متابعة النوم', 'طوارئ 24/7']
    },
    {
      id: 'special' as ServiceType,
      name: 'رعاية خاصة',
      icon: '🎯',
      description: 'رعاية لذوي الاحتياجات الخاصة',
      price: 'من 150 ريال',
      color: 'from-cyan-400 to-teal-500',
      features: ['جليسات متخصصات', 'برامج علاجية', 'رعاية فردية', 'تدريب معتمد']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الخدمة</h2>
        <p className="text-gray-600">اختر الخدمة المناسبة لاحتياجاتك</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white mb-1">{service.name}</h3>
                    <p className="text-sm text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white/90">{service.price}</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white">
                  احجز الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🔒</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">الأمان أولاً</p>
            <p className="text-xs text-gray-600">
              جميع جليساتنا حاصلات على فحص جنائي وتدريب معتمد
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}