
import React, { useState, useEffect, useRef } from 'react';
import { Message, Language, Attachment } from '../types';
import { initializeChat, sendMessageToGemini } from '../services/geminiService';
import { getInitialGreeting, getTranslations, getHealthTips } from '../constants';
import { Send, Mic, Volume2, AlertTriangle, Lightbulb, Paperclip, X, Image as ImageIcon, Sparkles } from 'lucide-react';

interface ChatInterfaceProps {
  selectedLanguage: Language;
}

const SUGGESTIONS: Partial<Record<Language, string[]>> = {
  [Language.ENGLISH]: [
    "What are symptoms of Hypertension?",
    "Early signs of Diabetes?",
    "I have a constant headache",
    "Red flags for Heart Disease",
    "Am I at risk for NCDs?"
  ],
  [Language.MANDINKA]: [
    "Joloo yele taaman?",
    "Sukuroo taaman?",
    "N kungo ka dimi bake",
    "Saa teeloo la taaman",
    "N be kende?"
  ],
  [Language.WOLOF]: [
    "Mandeergu Tension?",
    "Mandeergu Diabète?",
    "Sama bopp dafay metti",
    "Nopp raykat bi",
    "Ndax dama am risk?"
  ],
  [Language.FULA]: [
    "Alaamaaji Ɓeydagol Yiiyam?",
    "Alaamaaji Sukara?",
    "Hoore am ina muusa",
    "Kulhuli Ɓernde",
    "Mbeɗa e risk?"
  ]
};

const ChatInterface: React.FC<ChatInterfaceProps> = ({ selectedLanguage }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = getTranslations(selectedLanguage).chat;
  const tInfo = getTranslations(selectedLanguage).info;

  const currentSuggestions = SUGGESTIONS[selectedLanguage] || SUGGESTIONS[Language.ENGLISH] || [];

  // Initialize chat on mount or language change
  useEffect(() => {
    const init = async () => {
      await initializeChat(selectedLanguage);
      setMessages([{
        id: 'init',
        role: 'model',
        text: getInitialGreeting(selectedLanguage),
        timestamp: Date.now()
      }]);
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLanguage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // File Handling
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Basic validation for images
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
      }

      setSelectedFile(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Split to get just the base64 data, removing "data:image/jpeg;base64,"
          const base64 = reader.result.split(',')[1];
          resolve(base64);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSend = async (textOverride?: string) => {
    // Use textOverride if provided (for suggestion chips), otherwise use state
    const textToSend = textOverride !== undefined ? textOverride : inputValue;

    if ((!textToSend.trim() && !selectedFile) || isLoading) return;

    const currentText = textToSend;
    const currentFile = selectedFile;
    const currentPreview = previewUrl;

    // Reset input state immediately
    if (!textOverride) setInputValue('');
    clearFile();
    setIsLoading(true);

    let attachment: Attachment | undefined;

    try {
      if (currentFile && currentPreview) {
        const base64Data = await convertFileToBase64(currentFile);
        attachment = {
          type: 'image',
          mimeType: currentFile.type,
          data: base64Data,
          preview: currentPreview
        };
      }

      const userMsg: Message = {
        id: Date.now().toString(),
        role: 'user',
        text: currentText,
        timestamp: Date.now(),
        attachment: attachment
      };

      setMessages(prev => [...prev, userMsg]);

      const stream = await sendMessageToGemini(userMsg.text, attachment);
      
      if (stream) {
        const botMsgId = (Date.now() + 1).toString();
        let fullText = '';
        
        // Optimistic update for bot message
        setMessages(prev => [...prev, {
          id: botMsgId,
          role: 'model',
          text: '',
          timestamp: Date.now()
        }]);

        for await (const chunk of stream) {
          fullText += chunk;
          setMessages(prev => prev.map(msg => 
            msg.id === botMsgId ? { ...msg, text: fullText } : msg
          ));
        }
      }
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'system',
        text: "Network error. Please check your connection.",
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestTips = () => {
    const tips = getHealthTips(selectedLanguage);
    const formattedTips = tips.map(tip => `🌿 *${tip.title}*\n${tip.text}`).join('\n\n');
    
    const tipsMessage: Message = {
      id: Date.now().toString(),
      role: 'model',
      text: `**${tInfo.title}**\n\n${formattedTips}`,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, tipsMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Mock TTS function
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      if (selectedLanguage === Language.ENGLISH) utterance.lang = 'en-US';
      else if (selectedLanguage === Language.FRENCH) utterance.lang = 'fr-FR';
      else if (selectedLanguage === Language.SPANISH) utterance.lang = 'es-ES';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#efe7dd] bg-opacity-30 pb-24 relative">
       {/* Chat Header background pattern */}
       <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
            style={{backgroundImage: 'radial-gradient(#0ea5e9 0.5px, transparent 0.5px)', backgroundSize: '10px 10px'}}>
       </div>

      {/* Warning Header */}
      <div className="bg-yellow-50 px-4 py-2 border-b border-yellow-100 flex items-center justify-center gap-2 text-xs text-yellow-800 z-10 shadow-sm sticky top-0">
        <AlertTriangle size={14} className="text-yellow-600" />
        <span className="font-medium">{t.warning}</span>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 z-10">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`relative max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 shadow-sm text-sm md:text-base group ${
                msg.role === 'user'
                  ? 'bg-brand-600 text-white rounded-br-lg' 
                  : msg.role === 'system' 
                  ? 'bg-red-100 text-red-800 w-full text-center border border-red-200'
                  : 'bg-white text-gray-800 rounded-bl-lg'
              }`}
            >
              {/* Attachment Display */}
              {msg.attachment && (
                <div className="mb-3 rounded-lg overflow-hidden border border-white/20 bg-black/10">
                  <img 
                    src={msg.attachment.preview} 
                    alt="Attachment" 
                    className="max-w-full h-auto max-h-64 object-cover"
                  />
                </div>
              )}

              <p className="whitespace-pre-wrap leading-relaxed">
                {msg.text}
              </p>
              
              <div className={`text-[10px] mt-1 flex items-center gap-1 ${msg.role === 'user' ? 'text-brand-200 justify-end' : 'text-gray-400'}`}>
                 {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 {msg.role === 'model' && (
                    <button 
                      onClick={() => speak(msg.text)}
                      className="ml-2 p-1 hover:text-brand-600 transition-colors"
                      aria-label="Read aloud"
                    >
                      <Volume2 size={12} />
                    </button>
                 )}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white rounded-2xl rounded-bl-lg px-4 py-3 shadow-sm border border-gray-100 flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75" />
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 z-20 pb-safe shadow-[0_-1px_3px_rgba(0,0,0,0.05)]">
        {/* Suggestions Chips */}
        {currentSuggestions.length > 0 && (
          <div className="overflow-x-auto no-scrollbar px-4 py-2 border-b border-gray-50 bg-gray-50/50 flex items-center gap-2">
            <Sparkles size={14} className="text-brand-400 flex-shrink-0 mr-1" />
            {currentSuggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sug)}
                disabled={isLoading}
                className="flex-shrink-0 bg-white border border-gray-200 text-brand-700 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm hover:bg-brand-50 hover:border-brand-200 hover:text-brand-800 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* File Preview Area */}
        {previewUrl && (
          <div className="px-4 pt-3 pb-1 flex items-center animate-in slide-in-from-bottom-2 fade-in duration-300">
            <div className="relative inline-block group">
              <div className="h-20 w-20 rounded-xl border border-brand-200 overflow-hidden bg-gray-50 shadow-md">
                <img src={previewUrl} alt="Preview" className="h-full w-full object-cover" />
              </div>
              <button 
                onClick={clearFile}
                className="absolute -top-2 -right-2 bg-gray-900 text-white rounded-full p-1.5 shadow-md hover:bg-red-500 transition-colors"
                title="Remove image"
              >
                <X size={12} strokeWidth={3} />
              </button>
            </div>
          </div>
        )}

        <div className="p-3">
          <div className="flex items-end gap-2 max-w-3xl mx-auto">
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/*"
              className="hidden"
            />

            <button 
              onClick={() => fileInputRef.current?.click()}
              className={`p-3 rounded-full transition-all duration-200 ${
                selectedFile 
                  ? 'text-brand-600 bg-brand-50 ring-2 ring-brand-200' 
                  : 'text-gray-400 hover:text-brand-600 hover:bg-gray-100'
              }`}
              title="Attach Image"
            >
              <ImageIcon size={22} />
            </button>

            <button 
              onClick={handleRequestTips}
              className="p-3 text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 rounded-full transition-colors hidden sm:block"
              title="Show Health Tips"
            >
              <Lightbulb size={22} />
            </button>
            
            <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2 border border-transparent focus-within:border-brand-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={t.placeholder}
                className="w-full bg-transparent border-0 focus:ring-0 resize-none max-h-32 text-sm py-2"
                rows={1}
                style={{ minHeight: '24px', height: inputValue.length > 50 ? 'auto' : '24px' }}
              />
            </div>

            <button 
              onClick={() => handleSend()}
              disabled={isLoading || (!inputValue.trim() && !selectedFile)}
              className={`p-3 rounded-full shadow-md transition-all transform active:scale-95 ${
                isLoading || (!inputValue.trim() && !selectedFile)
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed scale-100' 
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              }`}
            >
              <Send size={20} className={isLoading ? 'opacity-0' : 'opacity-100'} />
              {isLoading && <div className="absolute inset-0 flex items-center justify-center"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div></div>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
