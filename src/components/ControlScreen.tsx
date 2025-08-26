import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface ControlScreenProps {
  onNavigate: (screen: "input" | "display" | "control") => void;
}

export default function ControlScreen({ onNavigate }: ControlScreenProps) {
  const settings = useQuery(api.displaySettings.getDisplaySettings);
  const updateSettings = useMutation(api.displaySettings.updateDisplaySettings);
  const clearTexts = useMutation(api.texts.clearAllTexts);
  
  const [isVisible, setIsVisible] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#1f2937");
  const [fontSize, setFontSize] = useState("text-lg");

  // تحديث القيم المحلية عند تحميل الإعدادات
  useState(() => {
    if (settings) {
      setIsVisible(settings.isVisible);
      setBackgroundColor(settings.backgroundColor);
      setTextColor(settings.textColor);
      setFontSize(settings.fontSize);
    }
  });

  const handleUpdateSettings = async () => {
    try {
      await updateSettings({
        isVisible,
        backgroundColor,
        textColor,
        fontSize,
      });
      toast.success("تم تحديث الإعدادات بنجاح");
    } catch (error) {
      toast.error("حدث خطأ في تحديث الإعدادات");
    }
  };

  const handleClearTexts = async () => {
    if (window.confirm("هل أنت متأكد من حذف جميع النصوص؟")) {
      try {
        await clearTexts();
        toast.success("تم حذف جميع النصوص");
      } catch (error) {
        toast.error("حدث خطأ في حذف النصوص");
      }
    }
  };

  if (settings === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            لوحة التحكم
          </h1>
          <p className="text-lg text-gray-600">
            تحكم في إعدادات شاشة العرض
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-center mb-8">
          <button
            onClick={() => onNavigate("input")}
            className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
          >
            شاشة الإدخال
          </button>
          <button
            onClick={() => onNavigate("display")}
            className="bg-green-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-green-700 transition-colors shadow-lg"
          >
            شاشة العرض
          </button>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
          {/* Display Visibility */}
          <div className="border-b pb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">عرض الشاشة</h3>
            <div className="flex items-center gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={(e) => setIsVisible(e.target.checked)}
                  className="sr-only"
                />
                <div className={`relative w-12 h-6 rounded-full transition-colors ${isVisible ? 'bg-green-500' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${isVisible ? 'translate-x-6' : ''}`}></div>
                </div>
                <span className="mr-3 text-lg">
                  {isVisible ? "الشاشة مرئية" : "الشاشة مخفية"}
                </span>
              </label>
            </div>
          </div>

          {/* Colors */}
          <div className="border-b pb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">الألوان</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  لون الخلفية
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-12 h-12 rounded-lg border-2 border-gray-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  لون النص
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-12 h-12 rounded-lg border-2 border-gray-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Font Size */}
          <div className="border-b pb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">حجم الخط</h3>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
            >
              <option value="text-sm">صغير</option>
              <option value="text-base">متوسط</option>
              <option value="text-lg">كبير</option>
              <option value="text-xl">كبير جداً</option>
              <option value="text-2xl">ضخم</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleUpdateSettings}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              حفظ الإعدادات
            </button>
            
            <button
              onClick={handleClearTexts}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold py-4 px-6 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              حذف جميع النصوص
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">معاينة</h3>
          <div 
            className="p-6 rounded-xl min-h-32 flex items-center justify-center"
            style={{ 
              backgroundColor: backgroundColor,
              color: textColor 
            }}
          >
            <p className={`${fontSize} text-center`} dir="rtl">
              هذا مثال على كيفية ظهور النص في شاشة العرض
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
