"use client";

import React, { createContext, useContext, useState } from "react";

interface AuthContextType {
  view: string;
  setView: (view: string) => void;
}

const AuthContext = createContext<AuthContextType>({
  view: "signIn",
  setView: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState("signIn");

  return (
    <AuthContext.Provider value={{ view, setView }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
