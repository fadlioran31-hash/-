/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Book, Calculator, Mic, Image as ImageIcon, Video, Heart } from 'lucide-react';
import EducationalContent from './components/EducationalContent';
import ZakatCalculator from './components/ZakatCalculator';
import AIAssistant from './components/AIAssistant';
import ImageEditor from './components/ImageEditor';
import VideoGenerator from './components/VideoGenerator';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'education' | 'calculator' | 'assistant' | 'image' | 'video';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('education');

  const tabs = [
    { id: 'education', label: 'الدروس', icon: Book },
    { id: 'calculator', label: 'الحاسبة', icon: Calculator },
    { id: 'assistant', label: 'المساعد', icon: Mic },
    { id: 'image', label: 'الصور', icon: ImageIcon },
    { id: 'video', label: 'الفيديو', icon: Video },
  ];

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <span className="text-xl font-serif font-bold text-emerald-900 hidden sm:block">دليل الزكاة الذكي</span>
            </div>

            <nav className="flex gap-1 sm:gap-4" dir="rtl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-gray-500 hover:bg-emerald-50 hover:text-emerald-600'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden md:block">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'education' && <EducationalContent />}
            {activeTab === 'calculator' && <ZakatCalculator />}
            {activeTab === 'assistant' && <AIAssistant />}
            {activeTab === 'image' && <ImageEditor />}
            {activeTab === 'video' && <VideoGenerator />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-serif text-xl mb-4">﴿ وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ﴾</p>
          <p className="text-emerald-300 text-sm">منصة تعليمية ذكية لأحكام الزكاة - السنة الثانية ثانوي</p>
          <div className="mt-8 pt-8 border-t border-white/10 text-emerald-500 text-xs">
            © {new Date().getFullYear()} جميع الحقوق محفوظة - الأستاذ فضلي أحمد
          </div>
        </div>
      </footer>
    </div>
  );
}
