import React, { useState } from 'react';
import { Video, Sparkles, Play, Loader2, Monitor, Smartphone } from 'lucide-react';
import { generateZakatVideo } from '../services/gemini';

const VideoGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setVideoUrl(null);
    setStatus('بدأنا العمل على الفيديو الخاص بك...');
    
    try {
      // Create a sequence of messages to keep the user engaged
      const messages = [
        'جاري تحليل النص التعليمي...',
        'جاري إنشاء المشاهد البصرية...',
        'جاري معالجة الفيديو بدقة عالية...',
        'لحظات قليلة وسيكون الفيديو جاهزاً...'
      ];
      
      let msgIndex = 0;
      const interval = setInterval(() => {
        if (msgIndex < messages.length) {
          setStatus(messages[msgIndex]);
          msgIndex++;
        }
      }, 15000);

      const url = await generateZakatVideo(prompt, aspectRatio);
      clearInterval(interval);
      
      if (url) {
        setVideoUrl(url);
        setStatus('تم إنشاء الفيديو بنجاح!');
      }
    } catch (error) {
      console.error("Error generating video:", error);
      setStatus('عذراً، حدث خطأ أثناء إنشاء الفيديو.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-right" dir="rtl">
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-50">
        <h2 className="text-2xl font-serif text-emerald-900 mb-6 flex items-center gap-3">
          <Video className="w-6 h-6" />
          منشئ الفيديوهات التعليمية
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">صف الفيديو التعليمي الذي تريد إنشاءه</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="مثال: فيديو يشرح كيفية حساب زكاة الأنعام بطريقة مبسطة مع رسوم توضيحية..."
              className="w-full p-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none h-32 resize-none"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setAspectRatio('16:9')}
              className={`flex-1 p-4 rounded-2xl border flex items-center justify-center gap-2 transition-all ${aspectRatio === '16:9' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-600 border-gray-200'}`}
            >
              <Monitor className="w-5 h-5" />
              عرضي (16:9)
            </button>
            <button
              onClick={() => setAspectRatio('9:16')}
              className={`flex-1 p-4 rounded-2xl border flex items-center justify-center gap-2 transition-all ${aspectRatio === '9:16' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-600 border-gray-200'}`}
            >
              <Smartphone className="w-5 h-5" />
              طولي (9:16)
            </button>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!prompt || isGenerating}
            className="w-full py-4 bg-emerald-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
            إنشاء فيديو تعليمي بالذكاء الاصطناعي
          </button>

          {isGenerating && (
            <div className="text-center p-8 animate-pulse">
              <p className="text-emerald-700 font-medium">{status}</p>
              <p className="text-xs text-gray-400 mt-2">قد يستغرق هذا العمل بضع دقائق...</p>
            </div>
          )}

          {videoUrl && (
            <div className="mt-8 animate-in zoom-in-95 duration-500">
              <div className={`relative rounded-3xl overflow-hidden shadow-2xl bg-black ${aspectRatio === '9:16' ? 'max-w-xs mx-auto aspect-[9/16]' : 'aspect-video'}`}>
                <video 
                  src={videoUrl} 
                  controls 
                  className="w-full h-full object-contain"
                  poster="https://picsum.photos/seed/zakat/800/450"
                />
              </div>
              <div className="mt-4 flex justify-center">
                <a 
                  href={videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold hover:bg-emerald-200 transition-colors"
                >
                  فتح الفيديو في نافذة جديدة
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;
