import React, { useState, useEffect } from 'react';
import { criteriaData } from './data';
import { AssessmentState, Lang } from './types';
import { CheckboxItem } from './components/CheckboxItem';
import { ResultsModal } from './components/ResultsModal';
import { ClipboardList, ChevronLeft, ChevronRight, Save, User, ArrowLeft, ArrowRight, Globe } from 'lucide-react';

const translations = {
  he: {
    title: 'שאלון דיווח עצמי DIVA-5',
    subtitle: 'כלי להערכת הפרעת קשב וריכוז במבוגרים',
    patientName: 'שם המטופל',
    patientId: 'תעודת זהות (אופציונלי)',
    namePlaceholder: 'הכנס שם מלא',
    idPlaceholder: 'הכנס מספר תעודת זהות',
    startBtn: 'התחל שאלון',
    prev: 'הקודם',
    next: 'הבא',
    finish: 'צפה בתוצאות',
    instructions: 'הוראות: סמן/י את התיבות ליד הדוגמאות הרלוונטיות לגביך. סימפטומים בבגרות צריכים להיות נוכחים לפחות 6 חודשים. סימפטומים בילדות מתייחסים לגילאים 5-12.',
    part2: 'חלק 2: היפראקטיביות ואימפולסיביות',
    adult: 'בגרות (כיום)',
    child: 'ילדות (גילאי 5-12)',
    disclaimer: 'כלי זה נועד למטרות מידע בלבד ואינו מחליף ייעוץ רפואי מקצועי.',
    changeLang: 'שנה שפה'
  },
  en: {
    title: 'DIVA-5 Self Report',
    subtitle: 'ADHD Assessment Tool for Adults',
    patientName: 'Patient Name',
    patientId: 'Patient ID (Optional)',
    namePlaceholder: 'Enter full name',
    idPlaceholder: 'Enter ID number',
    startBtn: 'Start Assessment',
    prev: 'Previous',
    next: 'Next',
    finish: 'View Results',
    instructions: 'Instructions: Check the boxes for examples that apply to you. Adult symptoms must persist for at least 6 months. Childhood symptoms refer to ages 5-12.',
    part2: 'Part 2: Hyperactivity and Impulsivity',
    adult: 'Adulthood (Current)',
    child: 'Childhood (Ages 5-12)',
    disclaimer: 'This tool is for informational purposes only and does not replace professional medical advice.',
    changeLang: 'Change Language'
  },
  ar: {
    title: 'استبيان تقييم DIVA-5',
    subtitle: 'أداة تقييم اضطراب نقص الانتباه وفرط الحركة للبالغين',
    patientName: 'اسم المريض',
    patientId: 'رقم الهوية (اختياري)',
    namePlaceholder: 'أدخل الاسم الكامل',
    idPlaceholder: 'أدخل رقم الهوية',
    startBtn: 'ابدأ الاستبيان',
    prev: 'السابق',
    next: 'التالي',
    finish: 'عرض النتائج',
    instructions: 'تعليمات: حدد المربعات للأمثلة التي تنطبق عليك. يجب أن تستمر أعراض البالغين لمدة 6 أشهر على الأقل. تشير أعراض الطفولة إلى الأعمار من 5 إلى 12 عاماً.',
    part2: 'الجزء الثاني: فرط الحركة والاندفاع',
    adult: 'مرحلة البلوغ (حالياً)',
    child: 'مرحلة الطفولة (الأعمار 5-12)',
    disclaimer: 'هذه الأداة لأغراض معلوماتية فقط ولا تحل محل الاستشارة الطبية المتخصصة.',
    changeLang: 'تغيير اللغة'
  }
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Lang | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [patientDetails, setPatientDetails] = useState({ name: '', id: '' });
  const [activeTab, setActiveTab] = useState<number>(0);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<AssessmentState>(() => {
    const initial: AssessmentState = {};
    criteriaData.forEach(c => {
      initial[c.id] = { adultChecked: new Set(), childChecked: new Set() };
    });
    return initial;
  });

  useEffect(() => {
    if (lang) {
      document.documentElement.dir = (lang === 'en' ? 'ltr' : 'rtl');
      document.documentElement.lang = lang;
    }
  }, [lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    setHasStarted(true);
  };

  const handleExampleToggle = (cId: string, type: 'adult' | 'child', index: number) => {
    setAnswers(prev => {
      const current = prev[cId];
      const setKey = type === 'adult' ? 'adultChecked' : 'childChecked';
      const newSet = new Set(current[setKey] as Set<number>);
      newSet.has(index) ? newSet.delete(index) : newSet.add(index);
      return { ...prev, [cId]: { ...current, [setKey]: newSet } };
    });
  };

  if (!lang) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-english">
        <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl p-8 border border-gray-100 text-center animate-fadeIn">
          <Globe size={48} className="text-primary-600 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-800 mb-8">Select Language</h1>
          <div className="space-y-4">
            <button 
              onClick={() => setLang('he')} 
              className="group relative w-full py-5 px-6 bg-white border-2 border-primary-100 text-primary-900 rounded-2xl font-bold text-lg hover:bg-primary-50 hover:border-primary-500 transition-all font-hebrew flex items-center justify-between"
            >
              <div className="flex flex-col items-start">
                <span className="text-xl">עברית</span>
                <span className="text-xs text-gray-400 font-sans">Hebrew</span>
              </div>
              <span className="text-xs bg-primary-100 px-2 py-1 rounded text-primary-600 font-sans uppercase">Right-to-Left</span>
            </button>

            <button 
              onClick={() => setLang('ar')} 
              className="group relative w-full py-5 px-6 bg-white border-2 border-primary-100 text-primary-900 rounded-2xl font-bold text-lg hover:bg-primary-50 hover:border-primary-500 transition-all font-arabic flex items-center justify-between"
            >
              <div className="flex flex-col items-start">
                <span className="text-xl text-right">العربية</span>
                <span className="text-xs text-gray-400 font-sans">Arabic</span>
              </div>
              <span className="text-xs bg-primary-100 px-2 py-1 rounded text-primary-600 font-sans uppercase">Right-to-Left</span>
            </button>

            <button 
              onClick={() => setLang('en')} 
              className="group relative w-full py-5 px-6 bg-white border-2 border-primary-100 text-primary-900 rounded-2xl font-bold text-lg hover:bg-primary-50 hover:border-primary-500 transition-all font-english flex items-center justify-between"
            >
              <div className="flex flex-col items-start">
                <span className="text-xl">English</span>
                <span className="text-xs text-gray-400 font-sans">English</span>
              </div>
              <span className="text-xs bg-primary-100 px-2 py-1 rounded text-primary-600 font-sans uppercase">Left-to-Right</span>
            </button>
          </div>
          <p className="mt-8 text-sm text-gray-400">Choose your preferred language to begin the assessment.</p>
        </div>
      </div>
    );
  }

  const t = translations[lang];
  const isRtl = lang !== 'en';
  const currentCriterion = criteriaData[activeTab];
  const currentContent = currentCriterion.translations[lang];
  const currentAnswer = answers[currentCriterion.id];
  const isPart2 = currentCriterion.id.startsWith('H');

  if (!hasStarted) {
    return (
      <div className={`min-h-screen bg-gray-50 flex items-center justify-center p-4 ${lang === 'he' ? 'font-hebrew' : lang === 'ar' ? 'font-arabic' : 'font-english'}`} dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-8 border border-gray-100 relative">
          <button 
            onClick={() => setLang(null)} 
            className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} p-2 rounded-full hover:bg-gray-100 transition-colors text-primary-600 flex items-center gap-1 text-sm font-medium`}
            title={t.changeLang}
          >
            <Globe size={20} />
            <span className="hidden sm:inline">{t.changeLang}</span>
          </button>

          <div className="flex flex-col items-center mb-8 mt-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <ClipboardList size={32} className="text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 text-center">{t.title}</h1>
            <p className="text-gray-500 text-center mt-2">{t.subtitle}</p>
          </div>

          <form onSubmit={handleStart} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.patientName}</label>
              <div className="relative">
                <User className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-3 text-gray-400`} size={20} />
                <input
                  type="text" required placeholder={t.namePlaceholder} value={patientDetails.name}
                  onChange={(e) => setPatientDetails({ ...patientDetails, name: e.target.value })}
                  className={`w-full ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 transition-all outline-none`}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.patientId}</label>
              <input
                type="text" placeholder={t.idPlaceholder} value={patientDetails.id}
                onChange={(e) => setPatientDetails({ ...patientDetails, id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 transition-all outline-none"
              />
            </div>
            <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3.5 rounded-xl hover:bg-primary-700 transition-colors shadow-lg flex items-center justify-center gap-2">
              {t.startBtn}
              {isRtl ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
            </button>
          </form>
          <div className="mt-6 text-xs text-center text-gray-400">{t.disclaimer}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-20 md:pb-10 bg-gray-50/50 ${lang === 'he' ? 'font-hebrew' : lang === 'ar' ? 'font-arabic' : 'font-english'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <ClipboardList className="text-primary-600" />
              {t.title}
            </h1>
            <div className="flex items-center gap-3">
              <button onClick={() => setLang(null)} className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-primary-600" title={t.changeLang}>
                <Globe size={18} />
              </button>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {activeTab + 1} / {criteriaData.length}
              </span>
            </div>
          </div>
          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden" dir="ltr">
            <div className={`h-full transition-all duration-300 ease-out ${isPart2 ? 'bg-orange-500' : 'bg-primary-500'}`}
              style={{ width: `${((activeTab + 1) / criteriaData.length) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900 leading-relaxed flex justify-between items-start gap-4">
          <div>{t.instructions}</div>
          <div className="hidden md:block text-start shrink-0">
            <span className="block font-bold text-blue-800">{patientDetails.name}</span>
            <span className="text-xs text-blue-600">{patientDetails.id}</span>
          </div>
        </div>

        {activeTab === 9 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm text-orange-900 leading-relaxed animate-fadeIn font-bold">
            {t.part2}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 bg-gray-50 border-b border-gray-100">
            <div className="flex items-start gap-3 mb-2">
              <span className={`text-white font-bold text-sm md:text-xl px-3 py-1 flex items-center justify-center rounded-lg shadow-sm shrink-0 mt-1 ${isPart2 ? 'bg-orange-500' : 'bg-primary-600'}`}>
                {currentCriterion.id}
              </span>
              <h2 className="text-lg md:text-xl font-bold text-gray-800 leading-snug">{currentContent.question}</h2>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            <div className="p-5">
              <h3 className={`font-bold mb-4 flex items-center gap-2 ${isPart2 ? 'text-orange-700' : 'text-primary-700'}`}>
                <span className={`w-1.5 h-6 rounded-full block ${isPart2 ? 'bg-orange-500' : 'bg-primary-500'}`}></span>
                {t.adult}
              </h3>
              <div className="space-y-3">
                {currentContent.adultExamples.map((ex, idx) => (
                  <CheckboxItem key={`a-${idx}`} label={ex} checked={currentAnswer?.adultChecked.has(idx) || false} onChange={() => handleExampleToggle(currentCriterion.id, 'adult', idx)} />
                ))}
              </div>
            </div>
            <div className="p-5 bg-slate-50/50">
              <h3 className={`font-bold mb-4 flex items-center gap-2 ${isPart2 ? 'text-pink-700' : 'text-purple-700'}`}>
                <span className={`w-1.5 h-6 rounded-full block ${isPart2 ? 'bg-pink-500' : 'bg-purple-500'}`}></span>
                {t.child}
              </h3>
              <div className="space-y-3">
                {currentContent.childExamples.map((ex, idx) => (
                  <CheckboxItem key={`c-${idx}`} label={ex} checked={currentAnswer?.childChecked.has(idx) || false} onChange={() => handleExampleToggle(currentCriterion.id, 'child', idx)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4 pt-4">
          <button
            onClick={() => setActiveTab(prev => Math.max(0, prev - 1))}
            disabled={activeTab === 0}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold transition-all ${
              activeTab === 0 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-white text-gray-700 shadow-sm border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {isRtl ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            {t.prev}
          </button>

          {activeTab === criteriaData.length - 1 ? (
            <button
              onClick={() => setShowResults(true)}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-bold shadow-md hover:bg-green-700 transition-all flex-1 justify-center max-w-[200px]"
            >
              <Save size={20} />
              {t.finish}
            </button>
          ) : (
            <button
              onClick={() => setActiveTab(prev => Math.min(criteriaData.length - 1, prev + 1))}
              className={`flex items-center gap-2 px-6 py-3 text-white rounded-xl font-bold shadow-md hover:brightness-110 transition-all flex-1 justify-center max-w-[200px] ${isPart2 ? 'bg-orange-600' : 'bg-primary-600'}`}
            >
              {t.next}
              {isRtl ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          )}
        </div>
      </main>

      {showResults && (
        <ResultsModal 
          answers={answers}
          patientName={patientDetails.name}
          patientId={patientDetails.id} 
          lang={lang}
          onClose={() => setShowResults(false)} 
        />
      )}
    </div>
  );
}

export default App;
