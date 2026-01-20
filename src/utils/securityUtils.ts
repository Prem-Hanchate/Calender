import CryptoJS from 'crypto-js';

const STORAGE_KEY = 'calendar_security';
const SECRET_KEY = 'calendar_app_secret_2025';

export interface SecuritySettings {
  passwordHash?: string;
  isLocked: boolean;
  lastActivity: number;
  autoLockMinutes: number;
}

export const hashPassword = (password: string): string => {
  return CryptoJS.SHA256(password).toString();
};

export const verifyPassword = (password: string, hash: string): boolean => {
  return hashPassword(password) === hash;
};

export const encryptData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

export const decryptData = (encryptedData: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Decryption error:', error);
    return '';
  }
};

export const loadSecuritySettings = (): SecuritySettings => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading security settings:', error);
  }
  return {
    isLocked: false,
    lastActivity: Date.now(),
    autoLockMinutes: 15,
  };
};

export const saveSecuritySettings = (settings: SecuritySettings): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving security settings:', error);
  }
};

export const updateLastActivity = (): void => {
  const settings = loadSecuritySettings();
  settings.lastActivity = Date.now();
  saveSecuritySettings(settings);
};

export const shouldAutoLock = (): boolean => {
  const settings = loadSecuritySettings();
  if (!settings.passwordHash || !settings.autoLockMinutes) return false;
  
  const inactiveMinutes = (Date.now() - settings.lastActivity) / (1000 * 60);
  return inactiveMinutes >= settings.autoLockMinutes;
};
