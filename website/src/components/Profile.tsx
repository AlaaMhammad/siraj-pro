import { User } from '../App';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Profile Header */}
      <div className="relative bg-white rounded-3xl p-6 mb-6 shadow-lg border border-gray-100 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-blue-600 to-cyan-600 -z-0"></div>
        
        {/* Profile content */}
        <div className="relative z-10">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="relative mb-4">
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white shadow-xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-amber-400 rounded-full p-2 shadow-lg">
                <span className="text-lg">⭐</span>
              </div>
            </div>
            <h2 className="text-gray-800 mb-1">{user.name}</h2>
            <p className="text-gray-600 text-sm mb-3">{user.email}</p>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 text-white px-4 py-2 rounded-full shadow-md">
              <span>⭐</span>
              <span className="text-sm">عميل ذهبي</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3 mb-6">
        <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow" onClick={onAccountInfo}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>
            <span className="text-gray-800">معلومات الحساب</span>
          </div>
          <span className="text-gray-400">←</span>
        </button>

        <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow" onClick={onHelp}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">❓</span>
            <span className="text-gray-800">المساعدة والدعم</span>
          </div>
          <span className="text-gray-400">←</span>
        </button>
      </div>

      {/* App Info */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="text-gray-600">الإصدار</span>
          <span className="text-gray-800">1.0.0</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">اللغة</span>
          <span className="text-gray-800">العربية</span>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-4 flex items-center justify-center gap-2 transition-colors border border-red-200"
      >
        <span>🚪</span>
        <span>تسجيل الخروج</span>
      </button>

      {/* Delete Account Button */}
      <button
        onClick={onDeleteAccount}
        className="w-full bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-xl py-4 flex items-center justify-center gap-2 transition-colors border border-gray-200 hover:border-red-200 mt-3"
      >
        <span>🗑️</span>
        <span>حذف الحساب</span>
      </button>

      {/* Footer Links */}
      <div className="flex justify-center gap-6 mt-6 text-sm text-gray-500">
        <button className="hover:text-gray-700" onClick={onTerms}>الشروط والأحكام</button>
        <span>•</span>
        <button className="hover:text-gray-700" onClick={onPrivacy}>سياسة الخصوصية</button>
      </div>
    </div>
  );
}