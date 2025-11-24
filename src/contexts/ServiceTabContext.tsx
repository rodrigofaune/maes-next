"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ServiceTabContextType {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

const ServiceTabContext = createContext<ServiceTabContextType | undefined>(undefined);

export function ServiceTabProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState("cerco-electrico");

  return (
    <ServiceTabContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </ServiceTabContext.Provider>
  );
}

export function useServiceTab() {
  const context = useContext(ServiceTabContext);
  if (context === undefined) {
    throw new Error("useServiceTab must be used within a ServiceTabProvider");
  }
  return context;
}
