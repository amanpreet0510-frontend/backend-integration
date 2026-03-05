"use client";
import React, { useContext } from 'react';
import { ThemeContext } from "./useContextHook/createContext";

const Navbar = () => {
    const { color } = useContext(ThemeContext);
    
  return (
    <p style={{ backgroundColor: color }}>navbar</p>
  )
}

export default Navbar;