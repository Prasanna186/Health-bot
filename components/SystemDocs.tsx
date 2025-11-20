import React from 'react';
import { Server, Database, Brain, Users, Phone, Shield, Code, Layers, Activity } from 'lucide-react';

const SystemDocs: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-6 pb-24 max-w-5xl mx-auto bg-white min-h-screen">
      <header className="mb-12 border-b border-gray-100 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-brand-600 text-white p-2 rounded-lg">
            <Layers size={24} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">System Architecture</h1>
        </div>
        <p className="text-gray-500">NCD Prevention Chatbot – The Gambia | SDG 3 Aligned</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Overview & Logic */}
        <div className="lg:col-span-2 space-y-10">
          
          <section>
            <h2 className="text-xl font-bold text-brand-800 mb-4 flex items-center gap-2">
              <Users size={20}/> Executive Overview
            </h2>
            <div className="prose prose-sm text-gray-600 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <p className="mb-2">
                **Project:** Non-Communicable Diseases (NCD) Prevention Chatbot – The Gambia.
              </p>
              <p className="mb-2">
                **Objective:** Combat the rising burden of Hypertension and Diabetes in The Gambia through accessible, multilingual AI guidance.
              </p>
              <p>
                **Target:** Adults 30+ in Urban (Banjul/Serrekunda) and Rural (URR/CRR) areas.
                Supports English, Mandinka, Wolof, and Fula to ensure inclusivity across literacy levels.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-800 mb-4 flex items-center gap-2">
              <Server size={20}/> Technical Architecture
            </h2>
            
            <div className="bg-gray-900 text-gray-300 p-6 rounded-2xl font-mono text-xs overflow-x-auto shadow-lg">
              <pre>{`
[ USER TOUCHPOINTS ]
      |
      +--- Web/PWA (React + Tailwind) <---> [ YOU ARE HERE ]
      |
      +--- WhatsApp Business API (Twilio)
      |
      +--- USSD/SMS Gateway (Africell/QCell)
              |
              v
[ API GATEWAY (Node.js/Express) ]
      |
      +--- Rate Limiting / Auth
      |
      v
[ CORE BACKEND SERVICE ]
      |
      +--- [ Conversation Controller ]
      |       |
      |       +--- Context Manager (Redis)
      |       +--- Safety Layer (PII Redaction)
      |
      +--- [ AI ENGINE ]
      |       |
      |       +--- Google Gemini 2.5 Flash
      |       +--- System Prompt (WHO Guidelines)
      |       +--- Few-Shot Examples (Gambian Context)
      |
      +--- [ DATA LAYER ]
              |
              +--- PostgreSQL (User Profiles, Health Logs)
              +--- Vector DB (Knowledge Base Embeddings)
              `}</pre>
            </div>
          </section>

          <section>
             <h2 className="text-xl font-bold text-brand-800 mb-4 flex items-center gap-2">
              <Code size={20}/> API Design & Schema
            </h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-xl p-4">
                 <div className="flex items-center gap-2 mb-2">
                   <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">POST</span>
                   <code className="text-sm font-mono">/api/v1/chat/message</code>
                 </div>
                 <pre className="bg-gray-50 p-3 rounded text-xs text-gray-600 overflow-x-auto">
{`{
  "userId": "uuid-1234",
  "text": "I have a headache and feel dizzy",
  "language": "WOLOF",
  "channel": "WHATSAPP"
}`}
                 </pre>
              </div>

              <div className="border border-gray-200 rounded-xl p-4">
                 <div className="flex items-center gap-2 mb-2">
                   <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">GET</span>
                   <code className="text-sm font-mono">/api/v1/user/risk-score</code>
                 </div>
                 <pre className="bg-gray-50 p-3 rounded text-xs text-gray-600 overflow-x-auto">
{`{
  "riskLevel": "HIGH",
  "factors": ["TOBACCO", "HYPERTENSION_HISTORY"],
  "recommendedAction": "REFER_TO_CLINIC"
}`}
                 </pre>
              </div>
            </div>
          </section>

        </div>

        {/* Right Column: Specs & Roadmap */}
        <div className="space-y-8">
          
          <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Shield size={18}/> Safety & Ethics</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="text-green-500">✔</span>
                <span><strong>Data Privacy:</strong> End-to-end encryption. No PII sent to LLM without masking.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✔</span>
                <span><strong>Medical Disclaimer:</strong> Explicit "Not a Doctor" warnings on every session start.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✔</span>
                <span><strong>Red Flag Detection:</strong> Hard-coded triggers for "Chest Pain" to bypass AI and show Emergency contacts.</span>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Activity size={18}/> Implementation Roadmap</h3>
            <ol className="relative border-l-2 border-brand-100 ml-3 space-y-6">
                <li className="ml-4">
                    <div className="absolute w-3 h-3 bg-brand-500 rounded-full -left-[7px] mt-1.5 border border-white ring-2 ring-brand-100"></div>
                    <h4 className="font-semibold text-gray-900 text-sm">Phase 1: Prototype (Current)</h4>
                    <p className="text-xs text-gray-500 mt-1">Web Chatbot, Risk Assessment, English/Mandinka/Wolof/Fula logic.</p>
                </li>
                <li className="ml-4">
                    <div className="absolute w-3 h-3 bg-gray-300 rounded-full -left-[7px] mt-1.5 border border-white"></div>
                    <h4 className="font-semibold text-gray-900 text-sm">Phase 2: WhatsApp Pilot</h4>
                    <p className="text-xs text-gray-500 mt-1">WhatsApp Business API Integration. Audio Voice Note input processing (STT).</p>
                </li>
                <li className="ml-4">
                    <div className="absolute w-3 h-3 bg-gray-300 rounded-full -left-[7px] mt-1.5 border border-white"></div>
                    <h4 className="font-semibold text-gray-900 text-sm">Phase 3: National Scale</h4>
                    <p className="text-xs text-gray-500 mt-1">Integration with Ministry of Health DHIS2 dashboard. USSD for offline access.</p>
                </li>
            </ol>
          </section>

          <div className="bg-brand-50 p-4 rounded-xl text-center">
            <p className="text-xs text-brand-800 font-medium">
              Built with Google Gemini 2.5 Flash
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SystemDocs;