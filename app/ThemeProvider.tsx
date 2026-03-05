"use client";
import { ReactNode,useState } from "react";
import { ThemeContext } from "./commonLayout/useContextHook/createContext";

export default function ThemeProvider({ children }: { children: ReactNode }) {

  const [color, setColor] = useState("#000000");
  return (
    <ThemeContext.Provider value={{ color, setColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

