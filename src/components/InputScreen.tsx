import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface InputScreenProps {
  onNavigate: (screen: "input" | "display" | "control") => void;
}

export default function InputScreen({ onNavigate }: InputScreenProps) {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addText = useMutation(api.texts.addText);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim()) {
      toast.error("يرجى إدخال نص");
      return;
    }

    setIsSubmitting(true);
    try {
      await addText({ content: text });
      setText("");
      toast.success("تم إضافة النص بنجاح");
    } catch (error) {
      toast.error("حدث خطأ في إضافة النص");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            خدمة عرض النصوص
          </h1>
          <p className="text-lg text-gray-600">
            أدخل النص الذي تريد عرضه
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="text" className="block text-lg font-medium text-gray-700 mb-3">
                النص المراد عرضه
              </label>
              <textarea
                id="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="اكتب النص هنا..."
                className="w-full h-32 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none text-lg"
                dir="rtl"
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting || !text.trim()}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? "جاري الإضافة..." : "إضافة النص"}
            </button>
          </form>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => onNavigate("display")}
            className="bg-green-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
          >
            شاشة العرض
          </button>
          <button
            onClick={() => onNavigate("control")}
            className="bg-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl"
          >
            لوحة التحكم
          </button>
        </div>
      </div>
    </div>
  );
}
