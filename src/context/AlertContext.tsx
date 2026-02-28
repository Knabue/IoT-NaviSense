import React, { createContext, useContext, useState } from 'react';

type AlertSeverity = 'Low' | 'Medium' | 'High';

type Alert = {
  id: string;
  type: 'smoke' | 'fire';
  title: string;
  severity: AlertSeverity;
  time: string;
  location: string;
  resolved: boolean;
};

type StatusInfo = {
  status: string;
  updated: string;
};

type DeviceLocation = {
  building: string;
  address: string;
};

type AlertContextType = {
  alerts: Alert[];
  smokeStatus: StatusInfo;
  fireStatus: StatusInfo;
  deviceLocation: DeviceLocation;
  resolveAlert: (id: string) => void;
  addAlert: (alert: Omit<Alert, 'id' | 'resolved'>) => void;
};

const AlertContext = createContext<AlertContextType | undefined>(undefined);

const initialAlerts: Alert[] = [
  {
    id: '1',
    type: 'smoke',
    title: 'Smoke Detected',
    severity: 'Medium',
    time: 'Feb 20, 2:55 PM',
    location: 'Kitchen Area',
    resolved: false,
  },
  {
    id: '2',
    type: 'fire',
    title: 'Fire Detected',
    severity: 'Low',
    time: 'Feb 19, 8:15 AM',
    location: 'Storage Room',
    resolved: true,
  },
  {
    id: '3',
    type: 'smoke',
    title: 'Smoke Detected',
    severity: 'Low',
    time: 'Feb 18, 4:45 PM',
    location: 'Bedroom',
    resolved: true,
  },
];

export const AlertProvider = ({ children }: { children: React.ReactNode }) => {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [smokeStatus, setSmokeStatus] = useState<StatusInfo>({ status: 'All Clear', updated: '2 min ago' });
  const [fireStatus, setFireStatus] = useState<StatusInfo>({ status: 'No Fire', updated: '2 min ago' });
  const [deviceLocation] = useState<DeviceLocation>({ building: 'Building A - 2nd Floor', address: '123 Main Street, Downtown' });

  const resolveAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, resolved: true } : a))
    );
  };

  const addAlert = (alert: Omit<Alert, 'id' | 'resolved'>) => {
    setAlerts((prev) => [{ ...alert, id: Date.now().toString(), resolved: false }, ...prev]);
  };

  return (
    <AlertContext.Provider value={{ alerts, smokeStatus, fireStatus, deviceLocation, resolveAlert, addAlert }}>
      {children}
    </AlertContext.Provider>
  );
};

export const useAlerts = (): AlertContextType => {
  const context = useContext(AlertContext);
  if (!context) throw new Error('useAlerts must be used within an AlertProvider');
  return context;
};