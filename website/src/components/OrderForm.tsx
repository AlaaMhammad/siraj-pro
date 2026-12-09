import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedHours, setSelectedHours] = useState<number>(3);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    childrenCount: 1,
    childrenAges: '',
    specialNeeds: '',
    price: serviceType === 'hourly' ? 45 : serviceType === 'daily' ? 180 : serviceType === 'overnight' ? 220 : 150
  });

  const serviceName = 
    serviceType === 'hourly' ? 'جليسة بالساعة' : 
    serviceType === 'daily' ? 'رعاية يومية' : 
    serviceType === 'overnight' ? 'رعاية ليلية' :
    'رعاية خاصة';

  const serviceIcon = 
    serviceType === 'hourly' ? '⏰' : 
    serviceType === 'daily' ? '☀️' : 
    serviceType === 'overnight' ? '🌙' :
    '🎯';

  const handleHoursChange = (hours: number) => {
    setSelectedHours(hours);
    const pricePerHour = 15;
    setFormData({ ...formData, price: hours * pricePerHour });
  };

  const handleChildrenCountChange = (count: number) => {
    setFormData({ ...formData, childrenCount: count });
    
    // تعديل السعر حسب عدد الأطفال
    let basePrice = serviceType === 'hourly' ? 45 : serviceType === 'daily' ? 180 : serviceType === 'overnight' ? 220 : 150;
    if (count > 1) {
      basePrice = basePrice + ((count - 1) * (basePrice * 0.3)); // زيادة 30% لكل طفل إضافي
    }
    
    if (serviceType === 'hourly') {
      setFormData({ ...formData, childrenCount: count, price: Math.round(selectedHours * 15 * (1 + ((count - 1) * 0.3))) });
    } else {
      setFormData({ ...formData, childrenCount: count, price: Math.round(basePrice) });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{serviceIcon}</span>
          <h2 className="text-gray-800">{serviceName}</h2>
        </div>
        <p className="text-gray-600">املأ البيانات لإتمام الحجز</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">تاريخ الخدمة</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-pink-500 focus:outline-none"
          />
        </div>

        {/* Time */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">الوقت المفضل</label>
          <select
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-pink-500 focus:outline-none"
          >
            <option value="">اختر الوقت</option>
            <option value="08:00">8:00 صباحاً</option>
            <option value="10:00">10:00 صباحاً</option>
            <option value="12:00">12:00 ظهراً</option>
            <option value="14:00">2:00 مساءً</option>
            <option value="16:00">4:00 مساءً</option>
            <option value="18:00">6:00 مساءً</option>
            <option value="20:00">8:00 مساءً</option>
          </select>
        </div>

        {/* Hours Selection for Hourly Service */}
        {serviceType === 'hourly' && (
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-3">عدد الساعات</label>
            <div className="grid grid-cols-4 gap-2">
              {[2, 3, 4, 5, 6, 8].map((hours) => (
                <button
                  key={hours}
                  type="button"
                  onClick={() => handleHoursChange(hours)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedHours === hours
                      ? 'border-pink-500 bg-pink-50 text-pink-700'
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="font-medium">{hours}</div>
                    <div className="text-xs text-gray-600">ساعة</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Children Count */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">عدد الأطفال</label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => formData.childrenCount > 1 && handleChildrenCountChange(formData.childrenCount - 1)}
              className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-xl disabled:opacity-50"
              disabled={formData.childrenCount <= 1}
            >
              -
            </button>
            <div className="flex-1 text-center">
              <div className="text-2xl font-medium text-pink-600">{formData.childrenCount}</div>
              <div className="text-xs text-gray-600">طفل/أطفال</div>
            </div>
            <button
              type="button"
              onClick={() => formData.childrenCount < 5 && handleChildrenCountChange(formData.childrenCount + 1)}
              className="w-10 h-10 rounded-full bg-pink-500 hover:bg-pink-600 text-white flex items-center justify-center text-xl disabled:opacity-50"
              disabled={formData.childrenCount >= 5}
            >
              +
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            {formData.childrenCount > 1 && 'زيادة 30% لكل طفل إضافي'}
          </p>
        </div>

        {/* Children Ages */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">
            أعمار الأطفال <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="مثال: 3 سنوات، 5 سنوات"
            value={formData.childrenAges}
            onChange={(e) => setFormData({ ...formData, childrenAges: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-pink-500 focus:outline-none"
          />
        </div>

        {/* Address */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">العنوان</label>
          <input
            type="text"
            required
            placeholder="أدخل عنوانك بالتفصيل"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-pink-500 focus:outline-none"
          />
        </div>

        {/* Special Needs */}
        {serviceType === 'special' && (
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">الاحتياجات الخاصة</label>
            <textarea
              rows={3}
              required
              placeholder="حدد نوع الاحتياجات الخاصة..."
              value={formData.specialNeeds}
              onChange={(e) => setFormData({ ...formData, specialNeeds: e.target.value })}
              className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-pink-500 focus:outline-none resize-none"
            />
          </div>
        )}

        {/* Details */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">تفاصيل إضافية (اختياري)</label>
          <textarea
            rows={3}
            placeholder="أي معلومات إضافية عن الأطفال (حساسية، أدوية، عادات...)..."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-pink-500 focus:outline-none resize-none"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">السعر الأساسي</span>
            <span className="text-gray-800">{formData.price} ريال</span>
          </div>
          {serviceType === 'hourly' && (
            <div className="flex items-center justify-between mb-2 text-sm">
              <span className="text-gray-600">({selectedHours} ساعات × 15 ريال × {formData.childrenCount} {formData.childrenCount === 1 ? 'طفل' : 'أطفال'})</span>
            </div>
          )}
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">ضريبة القيمة المضافة</span>
            <span className="text-gray-800">{(formData.price * 0.15).toFixed(2)} ريال</span>
          </div>
          <div className="border-t border-gray-300 pt-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-800">المجموع</span>
              <span className="text-pink-600">{(formData.price * 1.15).toFixed(2)} ريال</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">طريقة الدفع</label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
              <input type="radio" name="payment" defaultChecked className="text-pink-600" />
              <span className="text-sm">نقداً عند وصول الجليسة</span>
              <span className="mr-auto">💵</span>
            </label>
          </div>
        </div>

        {/* Safety Note */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-start gap-3">
            <span className="text-xl">🔒</span>
            <div>
              <p className="text-sm text-gray-700 mb-1">ملاحظة أمان</p>
              <p className="text-xs text-gray-600">
                ستتلقين معلومات الجليسة قبل الموعد بـ 24 ساعة. جميع جليساتنا حاصلات على فحص جنائي وتدريب معتمد.
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all"
          >
            تأكيد الحجز
          </button>
        </div>
      </form>
    </div>
  );
}