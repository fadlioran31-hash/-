import React from 'react';
import { BookOpen, CheckCircle, Info } from 'lucide-react';

const EducationalContent: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6 text-right" dir="rtl">
      <header className="border-b border-emerald-100 pb-6">
        <h1 className="text-4xl font-serif text-emerald-900 mb-2">أحكام الزكاة</h1>
        <p className="text-emerald-600 italic">المستوى: السنة الثانية ثانوي | المادة: علوم إسلامية</p>
      </header>

      <section className="bg-white rounded-3xl p-8 shadow-sm border border-emerald-50">
        <h2 className="text-2xl font-serif text-emerald-800 mb-6 flex items-center gap-3">
          <BookOpen className="w-6 h-6" />
          أوّلا- شروط وجوب الزكاة
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-emerald-700 border-r-4 border-emerald-500 pr-3">أ- شروط خاصّة بالـمـُزكي</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>الإسلام: لا تجب على غير المسلم كالكافر أو المرتد.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>الحرية: فلا زكاة على العبد لأنّ ما يملكه لسيّده.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>لا يشترط العقل ولا البلوغ في إخراج الزكاة.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-emerald-700 border-r-4 border-emerald-500 pr-3">ب- الشروط الخاصّة بالمال الـمـُزكى</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>بلوغ النصاب: مقدار من المال محدّد شرعا.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>حولان الحول: مرور عام هجري كامل (يستثنى الزروع).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>الملك التام: أن يكون المال تحت يد صاحبه.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>النماء: أن يكون المال فاضلا عن الحوائج الأصلية.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <span>السلامة من الدّين في العين.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif text-emerald-800 mb-6">ثانيا - الأموال التي تجب فيها الزكاة وأنصبتها</h2>
        
        <div className="grid gap-6">
          <div className="bg-emerald-50 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">1- زكاة الأنعام</h3>
            <p className="text-gray-600 mb-4">تشمل الإبل، البقر، والغنم. لكل منها نصاب محدد ومقدار زكاة يتصاعد مع زيادة العدد.</p>
            <div className="bg-white p-4 rounded-xl text-sm border border-emerald-100">
              <p>• الإبل: يبدأ النصاب من 5 رؤوس.</p>
              <p>• البقر: يبدأ النصاب من 30 رأساً.</p>
              <p>• الغنم: يبدأ النصاب من 40 رأساً.</p>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">2- زكاة الزروع والثمار</h3>
            <p className="text-gray-600 mb-2">النصاب: 5 أوسق (حوالي 653 كغ).</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-white p-4 rounded-xl border border-emerald-100 text-center">
                <div className="text-emerald-600 font-bold text-xl mb-1">10%</div>
                <div className="text-xs text-gray-500">مسقية بماء المطر</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-emerald-100 text-center">
                <div className="text-emerald-600 font-bold text-xl mb-1">5%</div>
                <div className="text-xs text-gray-500">مسقية بالآلات</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-emerald-100 text-center">
                <div className="text-emerald-600 font-bold text-xl mb-1">7.5%</div>
                <div className="text-xs text-gray-500">سقي مشترك</div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">3- زكاة العين (الذهب والفضة والمال)</h3>
            <p className="text-gray-600">الواجب فيها ربع العشر (2.5%).</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>• نصاب الذهب: 85 غرام.</li>
              <li>• نصاب الفضة: 595 غرام.</li>
              <li>• نصاب الأوراق النقدية: ما يعادل قيمة 85 غرام ذهب.</li>
            </ul>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">4- زكاة عروض التجارة</h3>
            <p className="text-gray-600">هي ما يعرض للبيع والشراء من سلع وبضائع وعقارات. نصابها هو نصاب الذهب أو الفضة، والواجب فيها 2.5%.</p>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">5- زكاة المعادن والركاز</h3>
            <p className="text-gray-600">المعدن: ما خلقه الله في الأرض ويحتاج لتصفية. الركاز: ما دفن في الجاهلية. المقدار الواجب فيه الخمس (20%) بمجرد العثور عليه.</p>
          </div>
        </div>
      </section>

      <section className="bg-emerald-900 text-white rounded-3xl p-8">
        <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
          <Info className="w-6 h-6" />
          ثالثا - مصارف الزكاة
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['الفقير', 'المسكين', 'العاملون عليها', 'المؤلفة قلوبهم', 'الرقاب', 'الغارمين', 'في سبيل الله', 'ابن السبيل'].map((item, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm p-3 rounded-lg text-center border border-white/20">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EducationalContent;
