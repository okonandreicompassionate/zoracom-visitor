import React, { createContext, useContext, useState } from 'react';

export const CheckInContext = createContext(undefined);

export function CheckInProvider({ children }) {
  const [checkInData, setCheckInData] = useState({ email: '', phone: '' });

  const setValues = (email, phone) => {
    setCheckInData({ email, phone });
  };

  return (
    <CheckInContext.Provider value={{ checkInData, setValues }}>
      {children}
    </CheckInContext.Provider>
  );
}

export function useCheckIn() {
  const context = useContext(CheckInContext);
  if (context === undefined) {
    throw new Error('useCheckIn must be used within a CheckInProvider');
  }
  return context;
}
