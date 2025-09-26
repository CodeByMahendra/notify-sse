"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface NotificationContextType {
  newUserFlag: boolean;
  paymentFlag: boolean;
  setNewUserFlag: (v:boolean)=>void;
  setPaymentFlag: (v:boolean)=>void;
}

const NotificationContext = createContext<NotificationContextType>({
  newUserFlag: false,
  paymentFlag: false,
  setNewUserFlag: ()=>{},
  setPaymentFlag: ()=>{},
});

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [newUserFlag, setNewUserFlag] = useState(false);
  const [paymentFlag, setPaymentFlag] = useState(false);

  useEffect(() => {
    const evtSource = new EventSource("/api/notifications/stream");
    evtSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setNewUserFlag(data.newUserFlag);
      setPaymentFlag(data.paymentFlag);
    };
    evtSource.onerror = ()=>{
      evtSource.close();
      setTimeout(()=>new EventSource("/api/notifications/stream"),3000);
    }
  }, []);

  return (
    <NotificationContext.Provider value={{ newUserFlag, paymentFlag, setNewUserFlag, setPaymentFlag }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  return useContext(NotificationContext);
}
