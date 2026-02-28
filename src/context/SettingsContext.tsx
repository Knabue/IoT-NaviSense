import React, { createContext, useContext, useState } from 'react';

type Settings = {
  pushNotifications: boolean;
  emailAlerts: boolean;
  smsMessages: boolean;
  sound: boolean;
  vibration: boolean;
  alertTone: string;
  sensitivityLevel: number;
  primaryContact: string;
  secondaryContact: string;
  emergencyEmail: string;
};

type SettingsContextType = {
  settings: Settings;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  resetSettings: () => void;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const defaultSettings: Settings = {
  pushNotifications: true,
  emailAlerts: true,
  smsMessages: false,
  sound: true,
  vibration: true,
  alertTone: 'Emergency Siren',
  sensitivityLevel: 0.7,
  primaryContact: '+1 (555) 123-4567',
  secondaryContact: '+1 (555) 987-6543',
  emergencyEmail: 'safety@example.com',
};

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
};