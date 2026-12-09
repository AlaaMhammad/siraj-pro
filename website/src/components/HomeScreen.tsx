import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'hourly': return 'جليسة بالساعة';
      case 'daily': return 'رعاية يومية';
      case 'overnight': return 'رعاية ليلية';
      case 'special': return 'رعاية خاصة';
      default: return 'خدمة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'hourly': return '⏰';
      case 'daily': return '☀️';
      case 'overnight': return '🌙';
      case 'special': return '🎯';
      default: return '👶';
    }
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 mt-2">
        <h1 className="text-gray-800 mb-1">مرحباً بك 👋</h1>
        <p className="text-gray-600">احجز جليسة أطفال موثوقة ومعتمدة</p>
      </div>

      {/* Services Grid - Moved to top */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">خدماتنا</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">⏰</span>
            <span className="text-sm">جليسة بالساعة</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-blue-400 to-blue-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">☀️</span>
            <span className="text-sm">رعاية يومية</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-purple-400 to-purple-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🌙</span>
            <span className="text-sm">رعاية ليلية</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-teal-400 to-teal-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🎯</span>
            <span className="text-sm">رعاية خاصة</span>
          </button>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <h3 className="text-gray-800 mb-3">الحجوزات الحالية</h3>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {getServiceIcon(order.serviceType)}
                    </span>
                    <div>
                      <p className="text-gray-800">
                        {getServiceName(order.serviceType)}
                      </p>
                      <p className="text-sm text-gray-600">{order.date} - {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    order.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status === 'in-progress' ? 'جارية' : 'قيد الانتظار'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{order.address}</p>
                {order.childrenCount && (
                  <p className="text-sm text-gray-600 mb-2">
                    عدد الأطفال: {order.childrenCount} • الأعمار: {order.childrenAges}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <p className="text-pink-600">{order.price} ريال</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">إحصائياتك</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-pink-500 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الحجوزات</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-green-600 mb-1">{orders.filter(o => o.status === 'completed').length}</p>
            <p className="text-xs text-gray-600">حجوزات مكتملة</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-blue-600 mb-1">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-gray-600">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>

      {/* Safety Badge */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🛡️</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">أطفالك في أمان</p>
            <p className="text-xs text-gray-600">
              جميع جليساتنا معتمدات ومدربات مع فحص جنائي
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}