import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface DisplayScreenProps {
  onNavigate: (screen: "input" | "display" | "control") => void;
}

export default function DisplayScreen({ onNavigate }: DisplayScreenProps) {
  const texts = useQuery(api.texts.getLatestTexts);
  const settings = useQuery(api.displaySettings.getDisplaySettings);

  if (texts === undefined || settings === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!settings.isVisible) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">الشاشة مخفية</h2>
          <button
            onClick={() => onNavigate("control")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            لوحة التحكم
          </button>
        </div>
      </div>
    );
  }

  const fontSizeClass = settings.fontSize || "text-lg";

  return (
    <div 
      className="min-h-screen p-8 relative"
      style={{ 
        backgroundColor: settings.backgroundColor,
        color: settings.textColor 
      }}
    >
      {/* Navigation Button */}
      <button
        onClick={() => onNavigate("input")}
        className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-lg z-10"
      >
        العودة للإدخال
      </button>

      <button
        onClick={() => onNavigate("control")}
        className="absolute top-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors shadow-lg z-10"
      >
        لوحة التحكم
      </button>

      {/* Header */}
      <div className="text-center mb-12 pt-16">
        <h1 className="text-4xl font-bold mb-4">شاشة العرض</h1>
        <p className="text-xl opacity-80">آخر 12 نص تم إدخالها</p>
      </div>

      {/* Texts Display */}
      {texts.length === 0 ? (
        <div className="text-center">
          <p className="text-2xl opacity-60">لا توجد نصوص للعرض</p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {texts.map((text, index) => (
              <div
                key={text._id}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-blue-500/20 text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                    #{index + 1}
                  </span>
                  <span className="text-sm opacity-60">
                    {new Date(text.timestamp).toLocaleString('ar-SA')}
                  </span>
                </div>
                <p 
                  className={`${fontSizeClass} leading-relaxed`}
                  dir="rtl"
                >
                  {text.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
