import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Wand2, Download, Loader2, Upload } from 'lucide-react';
import { editZakatImage } from '../services/gemini';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setIsProcessing(true);
    try {
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      const result = await editZakatImage(base64Data, prompt, mimeType);
      if (result) {
        setResultImage(result);
      }
    } catch (error) {
      console.error("Error editing image:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-right" dir="rtl">
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-50">
        <h2 className="text-2xl font-serif text-emerald-900 mb-6 flex items-center gap-3">
          <ImageIcon className="w-6 h-6" />
          محرر الصور الذكي
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50 flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-100 transition-colors overflow-hidden"
            >
              {image ? (
                <img src={image} alt="Original" className="w-full h-full object-cover" />
              ) : (
                <>
                  <Upload className="w-10 h-10 text-emerald-400 mb-2" />
                  <p className="text-emerald-600 font-medium">اختر صورة لتعديلها</p>
                  <p className="text-xs text-emerald-400 mt-1">مثال: مخطط زكاة أو إنفوجرافيك</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ماذا تريد أن تفعل بالصورة؟</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: أضف فلتر كلاسيكي، أو أضف نص 'زكاة المال' في الأعلى..."
                className="w-full p-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none h-32 resize-none"
              />
            </div>

            <button
              onClick={handleEdit}
              disabled={!image || !prompt || isProcessing}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isProcessing ? <Loader2 className="w-6 h-6 animate-spin" /> : <Wand2 className="w-6 h-6" />}
              تعديل الصورة بالذكاء الاصطناعي
            </button>

            {resultImage && (
              <div className="mt-6 animate-in fade-in slide-in-from-bottom-4">
                <p className="text-sm font-medium text-gray-700 mb-2">النتيجة:</p>
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <img src={resultImage} alt="Result" className="w-full" />
                  <a 
                    href={resultImage} 
                    download="zakat-edited.png"
                    className="absolute bottom-4 left-4 p-3 bg-white/90 backdrop-blur rounded-full text-emerald-600 hover:bg-white transition-colors"
                  >
                    <Download className="w-5 h-5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
