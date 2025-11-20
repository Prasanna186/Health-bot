
import React, { useState } from 'react';
import { Language } from '../types';
import { Shield, ChevronRight, Activity, Lock, Mail, Globe, AlertCircle } from 'lucide-react';

interface HomeProps {
  onLogin: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Home: React.FC<HomeProps> = ({ onLogin, language, setLanguage }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // UI Translations
  const t: Record<string, any> = {
    [Language.ENGLISH]: { 
      welcome: "Welcome to Kairaba", 
      subtitle: "Your AI partner for a healthy, vibrant life.",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      emailPlaceholder: "name@example.com",
      passwordPlaceholder: "••••••••",
      loginBtn: "Sign In",
      googleBtn: "Continue with Google",
      or: "or",
      loggingIn: "Signing in...",
      secure: "Private & HIPAA Compliant",
      tagline: "Preventing NCDs in The Gambia together.",
      forgotPass: "Forgot password?",
      signInTitle: "Sign in to your account",
      emailRequired: "Email is required",
      emailInvalid: "Please enter a valid email address",
      passwordRequired: "Password is required",
      passwordLength: "Password must be at least 6 characters"
    },
    [Language.MANDINKA]: { 
      welcome: "Bisimilla Kairaba to", 
      subtitle: "I la kende-yaa ballo.",
      emailLabel: "Email",
      passwordLabel: "Password",
      emailPlaceholder: "name@example.com",
      passwordPlaceholder: "••••••••",
      loginBtn: "Dukoo",
      googleBtn: "Dukoo ning Google",
      or: "wala",
      loggingIn: "A be dukoola...",
      secure: "Sutura",
      tagline: "Gambia la kende-yaa sababoo.",
      forgotPass: "I ñina la password?",
      signInTitle: "Dukoo i la account to",
      emailRequired: "Email man na noo",
      emailInvalid: "Email o man kende",
      passwordRequired: "Password man na noo",
      passwordLength: "Password man kanyi"
    },
    [Language.WOLOF]: { 
      welcome: "Aksil ak Jàmm", 
      subtitle: "Ndimbal ci sa wergu yaram.",
      emailLabel: "Email",
      passwordLabel: "Password",
      emailPlaceholder: "name@example.com",
      passwordPlaceholder: "••••••••",
      loginBtn: "Dugg",
      googleBtn: "Dugg ak Google",
      or: "wala",
      loggingIn: "Mu ngi dugg...",
      secure: "Sutura",
      tagline: "Aar wergu yaram ci Gambia.",
      forgotPass: "Fate nga password?",
      signInTitle: "Dugg ci sa kont",
      emailRequired: "Bindal sa email",
      emailInvalid: "Email bi baaxul",
      passwordRequired: "Bindal sa password",
      passwordLength: "Password bi dafa gatt"
    },
    [Language.FULA]: { 
      welcome: "A jaraama", 
      subtitle: "Balloowo cellal ma.",
      emailLabel: "Email",
      passwordLabel: "Password",
      emailPlaceholder: "name@example.com",
      passwordPlaceholder: "••••••••",
      loginBtn: "Naat",
      googleBtn: "Naat e Google",
      or: "walla",
      loggingIn: "No naata...",
      secure: "Sutura",
      tagline: "Dandude cellal Gambia.",
      forgotPass: "A yjitto password?",
      signInTitle: "Naat e konte ma",
      emailRequired: "Winndu email ma",
      emailInvalid: "Email ma moyyaa",
      passwordRequired: "Winndu password ma",
      passwordLength: "Password ma ina famdi"
    }
  };

  const text = t[language] || t[Language.ENGLISH];

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    let isValid = true;

    if (!email) {
      newErrors.email = text.emailRequired;
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = text.emailInvalid;
      isValid = false;
    }

    if (!password) {
      newErrors.password = text.passwordRequired;
      isValid = false;
    } else if (password.length < 6) {
        newErrors.password = text.passwordLength;
        isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    // Simulate network request and secure authentication
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row font-sans text-gray-900 bg-white">
      
      {/* Left Side (Desktop) / Top (Mobile) - Branding Area */}
      <div className="lg:w-1/2 w-full relative bg-brand-600 overflow-hidden flex flex-col justify-center p-8 lg:p-16 text-white">
        {/* Abstract ambient background */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 opacity-100 z-0"></div>
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-brand-400 opacity-20 rounded-full blur-3xl pointer-events-none mix-blend-screen"></div>
        
        <div className="relative z-10 max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
           <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 flex items-center justify-center mb-8 mx-auto lg:mx-0 shadow-2xl">
             <Activity size={48} className="text-white drop-shadow-lg" strokeWidth={1.5} />
           </div>
           
           <h1 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight text-white drop-shadow-sm">
             {text.welcome}
           </h1>
           
           <p className="text-brand-100 text-lg lg:text-2xl leading-relaxed opacity-95 font-light mb-8">
             {text.subtitle}
           </p>
           
           <div className="hidden lg:flex items-center gap-4 text-sm font-medium text-brand-200">
             <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10">AI Powered</span>
             <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10">WHO Compliant</span>
             <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10">Multilingual</span>
           </div>
        </div>

        {/* Mobile Transition Curve */}
        <div className="absolute bottom-0 left-0 w-full h-12 bg-white rounded-t-[3rem] lg:hidden translate-y-1"></div>
      </div>

      {/* Right Side - Login Form */}
      <div className="lg:w-1/2 w-full flex flex-col justify-center items-center p-6 lg:p-16 bg-white z-20 -mt-4 lg:mt-0">
        <div className="w-full max-w-md">
            
            {/* Header Actions */}
            <div className="flex justify-between items-center mb-10">
                <div className="lg:hidden">
                  {/* Mobile placeholder for spacing if needed */}
                </div>
                <div className="relative ml-auto">
                    <div className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 pl-3 pr-2 py-2 rounded-full border border-gray-200 transition-colors group">
                        <Globe size={16} className="text-gray-400 group-hover:text-brand-600 transition-colors"/>
                        <select 
                            value={language}
                            onChange={(e) => setLanguage(e.target.value as Language)}
                            className="bg-transparent text-sm font-medium text-gray-600 outline-none cursor-pointer appearance-none pr-6"
                            style={{backgroundImage: 'none'}}
                        >
                            <option value={Language.ENGLISH}>English</option>
                            <option value={Language.MANDINKA}>Mandinka</option>
                            <option value={Language.WOLOF}>Wolof</option>
                            <option value={Language.FULA}>Fula</option>
                            <option disabled>──────────</option>
                            <option value={Language.FRENCH}>Français</option>
                            <option value={Language.SPANISH}>Español</option>
                            <option value={Language.ARABIC}>العربية</option>
                            <option value={Language.CHINESE}>中文</option>
                        </select>
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                             <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-8">
               <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{text.signInTitle}</h2>
               <p className="text-gray-500 text-sm">{text.tagline}</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                    <label className={`text-sm font-semibold ml-1 ${errors.email ? 'text-red-600' : 'text-gray-700'}`}>
                        {text.emailLabel}
                    </label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail size={20} className={`${errors.email ? 'text-red-400' : 'text-gray-400 group-focus-within:text-brand-600'} transition-colors`} />
                        </div>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors(prev => ({...prev, email: undefined}));
                            }}
                            className={`block w-full pl-12 pr-4 py-4 border rounded-2xl text-base placeholder-gray-400 transition-all duration-200 outline-none ${
                                errors.email 
                                    ? 'bg-red-50 border-red-200 text-red-900 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
                                    : 'bg-gray-50 border-gray-200 text-gray-900 hover:border-gray-300 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10'
                            }`}
                            placeholder={text.emailPlaceholder}
                        />
                        {errors.email && (
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <AlertCircle size={18} className="text-red-500" />
                            </div>
                        )}
                    </div>
                    {errors.email && (
                        <p className="ml-1 text-sm text-red-600 animate-in slide-in-from-top-1 fade-in duration-200">{errors.email}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                        <label className={`text-sm font-semibold ${errors.password ? 'text-red-600' : 'text-gray-700'}`}>
                            {text.passwordLabel}
                        </label>
                        <a href="#" className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:underline">{text.forgotPass}</a>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock size={20} className={`${errors.password ? 'text-red-400' : 'text-gray-400 group-focus-within:text-brand-600'} transition-colors`} />
                        </div>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (errors.password) setErrors(prev => ({...prev, password: undefined}));
                            }}
                            className={`block w-full pl-12 pr-4 py-4 border rounded-2xl text-base placeholder-gray-400 transition-all duration-200 outline-none ${
                                errors.password 
                                    ? 'bg-red-50 border-red-200 text-red-900 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
                                    : 'bg-gray-50 border-gray-200 text-gray-900 hover:border-gray-300 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10'
                            }`}
                            placeholder={text.passwordPlaceholder}
                        />
                        {errors.password && (
                             <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <AlertCircle size={18} className="text-red-500" />
                            </div>
                        )}
                    </div>
                    {errors.password && (
                        <p className="ml-1 text-sm text-red-600 animate-in slide-in-from-top-1 fade-in duration-200">{errors.password}</p>
                    )}
                </div>

                <button 
                    type="submit" 
                    disabled={isLoading}
                    className={`w-full flex items-center justify-center py-4 rounded-2xl font-bold text-white text-lg shadow-xl shadow-brand-500/20 transition-all transform active:scale-[0.98] ${
                        isLoading
                        ? 'bg-gray-300 cursor-not-allowed shadow-none' 
                        : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600'
                    }`}
                >
                    {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>
                        {text.loginBtn} <ChevronRight size={20} className="ml-2 opacity-90" strokeWidth={2.5}/>
                        </>
                    )}
                </button>
            </form>

            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-100"></div>
                </div>
                <div className="relative flex justify-center">
                    <span className="px-4 bg-white text-xs font-semibold text-gray-400 uppercase tracking-wider">{text.or}</span>
                </div>
            </div>

            <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700 font-semibold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 group active:bg-gray-100"
            >
                <svg className="w-5 h-5 opacity-90 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24">
                    <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                    fill="#EA4335"
                    d="M12 4.66c1.61 0 3.06.55 4.21 1.64l3.16-3.16C17.45 1.14 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                </svg>
                <span>{text.googleBtn}</span>
            </button>

            <div className="mt-10 flex items-center justify-center gap-2 text-gray-400 opacity-80 hover:opacity-100 transition-opacity cursor-help" title="Your data is encrypted and handled according to WHO guidelines">
                <Shield size={14} className="text-brand-500" />
                <span className="text-xs font-medium">{text.secure}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
