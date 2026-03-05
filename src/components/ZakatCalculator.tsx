import React, { useState } from 'react';
import { Calculator, Coins, Wheat, Dog, Gem, ShoppingBag } from 'lucide-react';
import { calculateLivestockZakat, calculateCropsZakat, calculateMoneyZakat, calculateMineralsZakat } from '../utils/zakatLogic';

const ZakatCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'money' | 'livestock' | 'crops' | 'trade' | 'minerals'>('money');
  
  // Money State
  const [amount, setAmount] = useState<number>(0);
  const [goldPrice, setGoldPrice] = useState<number>(19000); // Default from text

  // Livestock State
  const [livestockType, setLivestockType] = useState<'camels' | 'cows' | 'sheep'>('sheep');
  const [count, setCount] = useState<number>(0);

  // Crops State
  const [weight, setWeight] = useState<number>(0);
  const [irrigation, setIrrigation] = useState<'rain' | 'machine' | 'mixed'>('rain');

  const renderMoneyCalc = () => {
    const result = calculateMoneyZakat(amount, goldPrice);
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">المبلغ المالي (دج)</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">سعر غرام الذهب الحالي (دج)</label>
          <input 
            type="number" 
            value={goldPrice} 
            onChange={(e) => setGoldPrice(Number(e.target.value))}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div className="mt-6 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
          <p className="text-emerald-800 font-bold text-lg mb-2">النتيجة:</p>
          {result.isEligible ? (
            <div className="text-emerald-700">
              <p>تجب عليك الزكاة بمقدار: <span className="text-2xl font-black">{result.due.toLocaleString()} دج</span></p>
              <p className="text-sm mt-2 opacity-75">النصاب الحالي: {result.nisab.toLocaleString()} دج</p>
            </div>
          ) : (
            <p className="text-gray-500">لم يبلغ مالك النصاب بعد ({result.nisab.toLocaleString()} دج)</p>
          )}
        </div>
      </div>
    );
  };

  const renderLivestockCalc = () => {
    const result = calculateLivestockZakat(livestockType, count);
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          {(['camels', 'cows', 'sheep'] as const).map(t => (
            <button
              key={t}
              onClick={() => setLivestockType(t)}
              className={`flex-1 p-3 rounded-xl border transition-all ${livestockType === t ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-600 border-gray-200'}`}
            >
              {t === 'camels' ? 'إبل' : t === 'cows' ? 'بقر' : 'غنم'}
            </button>
          ))}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">العدد الإجمالي</label>
          <input 
            type="number" 
            value={count} 
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div className="mt-6 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
          <p className="text-emerald-800 font-bold text-lg mb-2">الواجب إخراجه:</p>
          <p className="text-emerald-700 text-2xl font-black">{result}</p>
        </div>
      </div>
    );
  };

  const renderCropsCalc = () => {
    const result = calculateCropsZakat(weight, irrigation);
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">الوزن الإجمالي (كغ)</label>
          <input 
            type="number" 
            value={weight} 
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">طريقة السقي</label>
          <select 
            value={irrigation}
            onChange={(e) => setIrrigation(e.target.value as any)}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
          >
            <option value="rain">بماء المطر (10%)</option>
            <option value="machine">بالآلات (5%)</option>
            <option value="mixed">مشترك (7.5%)</option>
          </select>
        </div>
        <div className="mt-6 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
          <p className="text-emerald-800 font-bold text-lg mb-2">النتيجة:</p>
          {result.isEligible ? (
            <div className="text-emerald-700">
              <p>تجب الزكاة بمقدار: <span className="text-2xl font-black">{result.due.toFixed(2)} كغ</span></p>
            </div>
          ) : (
            <p className="text-gray-500">لم يبلغ المحصول النصاب (653 كغ)</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-6 text-right" dir="rtl">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="flex border-b border-gray-100">
          <button 
            onClick={() => setActiveTab('money')}
            className={`flex-1 p-4 flex flex-col items-center gap-1 transition-colors ${activeTab === 'money' ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <Coins className="w-6 h-6" />
            <span className="text-xs font-bold">الأموال</span>
          </button>
          <button 
            onClick={() => setActiveTab('livestock')}
            className={`flex-1 p-4 flex flex-col items-center gap-1 transition-colors ${activeTab === 'livestock' ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <Dog className="w-6 h-6" />
            <span className="text-xs font-bold">الأنعام</span>
          </button>
          <button 
            onClick={() => setActiveTab('crops')}
            className={`flex-1 p-4 flex flex-col items-center gap-1 transition-colors ${activeTab === 'crops' ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <Wheat className="w-6 h-6" />
            <span className="text-xs font-bold">الزروع</span>
          </button>
          <button 
            onClick={() => setActiveTab('trade')}
            className={`flex-1 p-4 flex flex-col items-center gap-1 transition-colors ${activeTab === 'trade' ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <ShoppingBag className="w-6 h-6" />
            <span className="text-xs font-bold">التجارة</span>
          </button>
          <button 
            onClick={() => setActiveTab('minerals')}
            className={`flex-1 p-4 flex flex-col items-center gap-1 transition-colors ${activeTab === 'minerals' ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <Gem className="w-6 h-6" />
            <span className="text-xs font-bold">المعادن</span>
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'money' && renderMoneyCalc()}
          {activeTab === 'livestock' && renderLivestockCalc()}
          {activeTab === 'crops' && renderCropsCalc()}
          {activeTab === 'trade' && renderMoneyCalc()}
          {activeTab === 'minerals' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">قيمة المعدن أو الركاز (دج)</label>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div className="mt-6 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-emerald-800 font-bold text-lg mb-2">الواجب إخراجه (الخمس 20%):</p>
                <p className="text-emerald-700 text-2xl font-black">{(amount * 0.2).toLocaleString()} دج</p>
                <p className="text-xs mt-2 text-emerald-600">تجب الزكاة في المعادن والركاز بمجرد العثور عليها.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ZakatCalculator;
