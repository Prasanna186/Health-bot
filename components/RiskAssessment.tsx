import React, { useState, useEffect } from 'react';
import { getRiskQuestions, getTranslations } from '../constants';
import { Language } from '../types';
import { Activity, CheckCircle, ChevronRight, RefreshCcw } from 'lucide-react';

interface RiskAssessmentProps {
  language: Language;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ language }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = getRiskQuestions(language);
  const t = getTranslations(language).risk;

  // Reset form when language changes to avoid mismatching answer strings
  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [language]);

  const handleSelect = (id: string, val: string) => {
    setAnswers(prev => ({ ...prev, [id]: val }));
  };

  const calculateRisk = () => {
    let riskScore = 0;
    
    Object.entries(answers).forEach(([qId, answer]) => {
      const lower = answer.toLowerCase();
      
      // Define keywords identifying positive/high-frequency answers
      // English: Yes, Daily, Every, Sometimes
      // Mandinka: Ha, Lung (lung o lung), Tumur (tumur o tumur)
      // Wolof: Waaw, Bés (bés bu nekk), Yenn (yenn saay)
      // Fula: Eey, Kala, Sahaa (sahaa e sahaa)
      const positiveKeywords = ['yes', 'daily', 'every', 'sometimes', 'ha', 'lung', 'tumur', 'waaw', 'bés', 'yenn', 'eey', 'kala', 'sahaa'];
      
      // Define keywords identifying negative answers
      // English: No
      // Mandinka: Hani
      // Wolof: Deet
      // Fula: Alaa
      const negativeKeywords = ['no', 'hani', 'deet', 'alaa'];

      if (qId === 'q3') {
        // Q3 is Physical Activity. Risk is lack of activity (answering NO).
        const isNegative = negativeKeywords.some(k => lower.startsWith(k));
        if (isNegative) {
          riskScore++;
        }
      } else {
        // Q1 (Smoke), Q2 (Salt), Q4 (BP), Q5 (Sugar/Attaya).
        // Risk is presence of habit (answering YES/OFTEN).
        // Note: Q2 'Rarely' should be safe. 'Rarely' doesn't match positiveKeywords.
        const isPositive = positiveKeywords.some(k => lower.includes(k));
        if (isPositive) {
          riskScore++;
        }
      }
    });
    return riskScore;
  };

  const riskScore = calculateRisk();
  const maxScore = questions.length;
  const progress = (Object.keys(answers).length / maxScore) * 100;

  if (submitted) {
    const isHighRisk = riskScore >= 2; // Threshold: 2 or more risk factors
    return (
      <div className="p-6 flex flex-col items-center h-full bg-gray-50 overflow-y-auto pb-24">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 text-center border border-gray-100 mt-4">
          <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 ${
            isHighRisk ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
          }`}>
            {isHighRisk ? <Activity size={48} /> : <CheckCircle size={48} />}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isHighRisk ? t.resultHigh : t.resultLow}
          </h2>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            {isHighRisk ? t.resultHighDesc : t.resultLowDesc}
          </p>

          {isHighRisk && (
            <div className="bg-red-50 rounded-xl p-4 text-left space-y-3 mb-8 border border-red-100">
              <h3 className="font-bold text-red-800 text-sm uppercase tracking-wide mb-2">{t.recTitle}</h3>
               <div className="space-y-2 text-sm text-red-700">
                  <p>• Visit a health center for a blood pressure check.</p>
                  <p>• Try to reduce salt (Maggi) and sugar intake.</p>
                  <p>• Aim for 30 mins of walking daily.</p>
               </div>
            </div>
          )}

          <button 
            onClick={() => { setSubmitted(false); setAnswers({}); }}
            className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
          >
            <RefreshCcw size={18} />
            {t.buttonStartOver}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4 pb-24 max-w-2xl mx-auto">
      <div className="bg-brand-600 text-white p-6 rounded-3xl mb-8 shadow-lg shadow-brand-500/30 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold mb-1">{t.title}</h1>
          <p className="text-brand-100 text-sm">{t.subtitle}</p>
          
          <div className="mt-6">
            <div className="flex justify-between text-xs font-medium mb-2 text-brand-100">
              <span>{t.progress}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-brand-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
        <Activity className="absolute -right-4 -bottom-4 text-brand-500 opacity-50 w-32 h-32" />
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <div key={q.id} className={`transition-all duration-500 ${Object.keys(answers).length >= idx ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'}`}>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-brand-200 transition-colors">
              <h3 className="text-gray-900 font-semibold mb-4 leading-snug">
                <span className="text-brand-500 mr-2">{idx + 1}.</span>
                {q.question}
              </h3>
              <div className="grid gap-2">
                {q.options?.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleSelect(q.id, opt)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                      answers[q.id] === opt
                        ? 'bg-brand-50 border-brand-500 text-brand-700 shadow-sm'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{opt}</span>
                      {answers[q.id] === opt && <CheckCircle size={18} className="text-brand-500" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 mb-8">
        <button
          disabled={Object.keys(answers).length !== questions.length}
          onClick={() => setSubmitted(true)}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl transition-all ${
            Object.keys(answers).length === questions.length
              ? 'bg-brand-600 text-white hover:bg-brand-700 hover:scale-[1.02] shadow-brand-500/30'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {t.buttonResults}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default RiskAssessment;