
export enum Language {
  // Gambia Core
  ENGLISH = 'English',
  MANDINKA = 'Mandinka',
  WOLOF = 'Wolof',
  FULA = 'Fula',
  
  // Major World Languages
  ARABIC = 'Arabic',
  CHINESE = 'Chinese',
  FRENCH = 'French',
  GERMAN = 'German',
  HINDI = 'Hindi',
  ITALIAN = 'Italian',
  JAPANESE = 'Japanese',
  KOREAN = 'Korean',
  PORTUGUESE = 'Portuguese',
  RUSSIAN = 'Russian',
  SPANISH = 'Spanish',
  TURKISH = 'Turkish',
  
  // Major African Languages
  AMHARIC = 'Amharic',
  HAUSA = 'Hausa',
  IGBO = 'Igbo',
  SWAHILI = 'Swahili',
  YORUBA = 'Yoruba',
  ZULU = 'Zulu'
}

export enum AppView {
  HOME = 'HOME',
  CHAT = 'CHAT',
  RISK_ASSESSMENT = 'RISK_ASSESSMENT',
  LEARN = 'LEARN',
  DASHBOARD = 'DASHBOARD'
}

export interface Attachment {
  type: 'image' | 'file';
  mimeType: string;
  data: string; // Base64 string
  preview?: string; // Full data URL for UI display
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
  attachment?: Attachment;
}

export interface RiskFactor {
  id: string;
  question: string;
  type: 'boolean' | 'scale' | 'select';
  options?: string[];
  value?: string | number | boolean;
}

export interface HealthMetric {
  date: string;
  systolic: number;
  diastolic: number;
  bloodSugar: number;
}
