import React, { createContext, useContext, useState, ReactNode } from "react";
import { Look } from "./services/api";

interface AppContextType {
  looks: Look[];
  setLooks: (looks: Look[]) => void;
  selectedLook: Look | null;
  setSelectedLook: (look: Look | null) => void;
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [looks, setLooks] = useState<Look[]>([]);
  const [selectedLook, setSelectedLook] = useState<Look | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(true);

  return (
    <AppContext.Provider
      value={{
        looks,
        setLooks,
        selectedLook,
        setSelectedLook,
        isOnline,
        setIsOnline,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
