"use client";
import React, { useContext } from 'react';
import { ThemeContext } from "./useContextHook/createContext";

const Navbar = () => {
    const context = useContext(ThemeContext);
    const color = context ? context.color : '#fff';

    
  return (
    <p style={{ backgroundColor: color }}>navbar</p>
  )
}

export default Navbar;