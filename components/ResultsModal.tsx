import React from 'react';
import { X, AlertCircle, Printer } from 'lucide-react';
import { AssessmentState, CriterionAnswer, Lang } from '../types';
import { criteriaData } from '../data';

interface ResultsModalProps {
  answers: AssessmentState;
  patientName: string;
  patientId: string;
  lang: Lang;
  onClose: () => void;
}

const uiStrings = {
  he: {
    resultsTitle: 'סיכום תוצאות',
    reportTitle: 'דוח אבחון עצמי DIVA-5',
    generatedAt: 'נוצר בתאריך',
    patientName: 'שם המטופל',
    patientId: 'תעודת זהות / מזהה',
    scoreSummary: 'סיכום ניקוד',
    attAdult: 'קשב וריכוז (מבוגר)',
    attChild: 'קשב וריכוז (ילד)',
    hypAdult: 'היפראקטיביות (מבוגר)',
    hypChild: 'היפראקטיביות (ילד)',
    part1Title: 'חלק 1: קשב וריכוז',
    part2Title: 'חלק 2: היפראקטיביות ואימפולסיביות',
    adultSymptoms: 'סימפטומים בבגרות:',
    childSymptoms: 'סימפטומים בילדות:',
    noSymptoms: 'לא דווחו סימפטומים בחלק זה.',
    note: 'הערה:',
    disclaimer: 'סיכום דיווח עצמי זה אינו מהווה אבחנה רפואית. קריטריון נחשב "קיים" אם סומנה לפחות דוגמה אחת. יש לפנות לאיש מקצוע מוסמך לקבלת אבחנה רשמית.',
    close: 'סגור',
    print: 'הדפס / שמור כ-PDF'
  },
  en: {
    resultsTitle: 'Results Summary',
    reportTitle: 'DIVA-5 Self-Assessment Report',
    generatedAt: 'Generated on',
    patientName: 'Patient Name',
    patientId: 'Patient ID',
    scoreSummary: 'Score Summary',
    attAdult: 'Attention (Adult)',
    attChild: 'Attention (Child)',
    hypAdult: 'Hyperactivity (Adult)',
    hypChild: 'Hyperactivity (Child)',
    part1Title: 'Part 1: Attention Deficit',
    part2Title: 'Part 2: Hyperactivity and Impulsivity',
    adultSymptoms: 'Adulthood Symptoms:',
    childSymptoms: 'Childhood Symptoms:',
    noSymptoms: 'No symptoms reported in this section.',
    note: 'Note:',
    disclaimer: 'This self-report summary is not a medical diagnosis. A criterion is considered "present" if at least one example was checked. A professional assessment is required for a formal diagnosis.',
    close: 'Close',
    print: 'Print / Save as PDF'
  },
  ar: {
    resultsTitle: 'ملخص النتائج',
    reportTitle: 'تقرير التقييم الذاتي DIVA-5',
    generatedAt: 'تم الإنشاء في',
    patientName: 'اسم المريض',
    patientId: 'رقم الهوية',
    scoreSummary: 'ملخص النتائج',
    attAdult: 'الانتباه (بالغ)',
    attChild: 'الانتباه (طفל)',
    hypAdult: 'فرط الحركة (بالغ)',
    hypChild: 'فرط الحركة (طفل)',
    part1Title: 'الجزء 1: نقص الانتباه',
    part2Title: 'الجزء 2: فرط الحركة والاندفاع',
    adultSymptoms: 'أعراض مرحلة البلوغ:',
    childSymptoms: 'أعراض مرحلة الطفولة:',
    noSymptoms: 'لم يتم الإبلاغ عن أعراض في هذا القسم.',
    note: 'ملاحظة:',
    disclaimer: 'هذا الملخص للتقرير الذاتي لا يشكل تشخيصاً طبياً. يُعتبر المعيار "موجوداً" إذا تم تحديد مثال واحد على الأقل. يلزم إجراء تقييم مهني للحصول على تشخيص رسمي.',
    close: 'إغلاق',
    print: 'طباعة / حفظ بتنسيق PDF'
  }
};

export const ResultsModal: React.FC<ResultsModalProps> = ({ answers, patientName, patientId, lang, onClose }) => {
  const isRtl = lang !== 'en';
  const t = uiStrings[lang];

  const isSymptomEndorsed = (answer: CriterionAnswer | undefined, type: 'adult' | 'child') => {
    if (!answer) return false;
    const checkedSet = type === 'adult' ? answer.adultChecked : answer.childChecked;
    return checkedSet.size > 0;
  };

  const attentionCriteria = criteriaData.filter(c => c.id.startsWith('A'));
  const hyperCriteria = criteriaData.filter(c => c.id.startsWith('H'));

  const adultAttCount = attentionCriteria.filter(c => isSymptomEndorsed(answers[c.id], 'adult')).length;
  const childAttCount = attentionCriteria.filter(c => isSymptomEndorsed(answers[c.id], 'child')).length;
  const adultHypCount = hyperCriteria.filter(c => isSymptomEndorsed(answers[c.id], 'adult')).length;
  const childHypCount = hyperCriteria.filter(c => isSymptomEndorsed(answers[c.id], 'child')).length;

  const handlePrint = () => {
    window.print();
  };

  const renderDetailedList = (criteria: typeof criteriaData) => {
    return criteria.map(c => {
      const ans = answers[c.id];
      const adultChecked = ans?.adultChecked || new Set();
      const childChecked = ans?.childChecked || new Set();
      const trans = c.translations[lang];

      if (adultChecked.size === 0 && childChecked.size === 0) return null;

      return (
        <div key={c.id} className="mb-6 border-b border-gray-100 pb-4 break-inside-avoid">
          <div className="flex items-start gap-2 mb-2">
            <span className="font-bold text-gray-800 shrink-0">{c.id}</span>
            <p className="text-gray-900 text-sm md:text-base">{trans.question}</p>
          </div>
          
          {adultChecked.size > 0 && (
            <div className={`${isRtl ? 'mr-6' : 'ml-6'} mb-2`}>
              <p className="text-xs font-bold text-gray-500 mb-1">{t.adultSymptoms}</p>
              <ul className={`list-disc ${isRtl ? 'mr-4' : 'ml-4'} text-sm text-gray-700`}>
                {Array.from(adultChecked).sort().map(idx => (
                  <li key={`a-${idx}`}>{trans.adultExamples[idx]}</li>
                ))}
              </ul>
            </div>
          )}

          {childChecked.size > 0 && (
            <div className={`${isRtl ? 'mr-6' : 'ml-6'}`}>
              <p className="text-xs font-bold text-gray-500 mb-1">{t.childSymptoms}</p>
              <ul className={`list-disc ${isRtl ? 'mr-4' : 'ml-4'} text-sm text-gray-700`}>
                {Array.from(childChecked).sort().map(idx => (
                  <li key={`c-${idx}`}>{trans.childExamples[idx]}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/50 backdrop-blur-sm animate-fadeIn overflow-y-auto print:absolute print:inset-0 print:bg-white print:p-0 ${lang === 'he' ? 'font-hebrew' : lang === 'ar' ? 'font-arabic' : 'font-english'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white w-full max-w-3xl md:rounded-2xl shadow-2xl flex flex-col min-h-screen md:min-h-0 md:max-h-[90vh] print:shadow-none print:max-h-none print:h-auto print:rounded-none">
        
        <div className="p-4 border-b flex justify-between items-center bg-gray-50 print:hidden">
          <h2 className="text-xl font-bold text-gray-800">{t.resultsTitle}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto print:overflow-visible">
          <div className="hidden print:block mb-6 border-b-2 border-primary-600 pb-4">
             <h1 className="text-2xl font-bold text-primary-800">{t.reportTitle}</h1>
             <p className="text-sm text-gray-500 mt-1">{t.generatedAt}: {new Date().toLocaleDateString(lang === 'he' ? 'he-IL' : lang === 'ar' ? 'ar-SA' : 'en-US')}</p>
          </div>

          <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-100 print:border-gray-300">
            <div className="grid grid-cols-2 gap-4">
              <div>
                 <p className="text-sm text-gray-500">{t.patientName}</p>
                 <p className="font-bold text-gray-900 text-lg">{patientName || 'Anonymous'}</p>
              </div>
              <div>
                 <p className="text-sm text-gray-500">{t.patientId}</p>
                 <p className="font-medium text-gray-700">{patientId || '-'}</p>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-4">{t.scoreSummary}</h3>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100 print:border-gray-300">
              <span className="block text-xs font-bold text-blue-800 mb-1">{t.attAdult}</span>
              <span className="text-2xl font-bold text-blue-600">{adultAttCount} / 9</span>
            </div>
            <div className="bg-purple-50 p-4 rounded-xl text-center border border-purple-100 print:border-gray-300">
              <span className="block text-xs font-bold text-purple-800 mb-1">{t.attChild}</span>
              <span className="text-2xl font-bold text-purple-600">{childAttCount} / 9</span>
            </div>
             <div className="bg-orange-50 p-4 rounded-xl text-center border border-orange-100 print:border-gray-300">
              <span className="block text-xs font-bold text-orange-800 mb-1">{t.hypAdult}</span>
              <span className="text-2xl font-bold text-orange-600">{adultHypCount} / 9</span>
            </div>
            <div className="bg-pink-50 p-4 rounded-xl text-center border border-pink-100 print:border-gray-300">
              <span className="block text-xs font-bold text-pink-800 mb-1">{t.hypChild}</span>
              <span className="text-2xl font-bold text-pink-600">{childHypCount} / 9</span>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white bg-slate-600 p-2 rounded mb-4 print:text-black print:bg-transparent print:border-b-2 print:border-slate-600 print:px-0">
                {t.part1Title}
              </h3>
              {adultAttCount === 0 && childAttCount === 0 ? (
                <p className="text-gray-500 italic">{t.noSymptoms}</p>
              ) : (
                renderDetailedList(attentionCriteria)
              )}
            </div>

            <div className="break-before-page">
              <h3 className="text-xl font-bold text-white bg-slate-600 p-2 rounded mb-4 print:text-black print:bg-transparent print:border-b-2 print:border-slate-600 print:px-0">
                {t.part2Title}
              </h3>
              {adultHypCount === 0 && childHypCount === 0 ? (
                <p className="text-gray-500 italic">{t.noSymptoms}</p>
              ) : (
                renderDetailedList(hyperCriteria)
              )}
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-lg flex gap-3 items-start print:bg-transparent print:border-gray-200 break-inside-avoid">
            <AlertCircle className="text-yellow-600 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-yellow-800 print:text-gray-600">
              <strong>{t.note}</strong> {t.disclaimer}
            </p>
          </div>
        </div>

        <div className="p-4 border-t bg-gray-50 flex gap-3 print:hidden">
          <button 
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl font-bold transition-colors"
          >
            {t.close}
          </button>
          <button 
            onClick={handlePrint}
            className="flex-1 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
          >
            <Printer size={20} />
            {t.print}
          </button>
        </div>
      </div>
    </div>
  );
};
