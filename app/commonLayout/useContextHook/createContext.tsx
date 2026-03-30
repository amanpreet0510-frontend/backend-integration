"use client";
import React, { Dispatch, SetStateAction } from 'react';

type ThemeContextType = {
  color: string;
  setColor: Dispatch<SetStateAction<string>>;
};

export const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);