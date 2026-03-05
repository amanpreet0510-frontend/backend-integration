"use client";
import React, { useContext } from "react";
import { ThemeContext } from "./createContext";

const ContextHook = () => {
  const {color } = useContext(ThemeContext);

  const newColor="#222222";

  return (
    <>
      <p style={{ backgroundColor: newColor || color }}>Color</p>
    </>
  );
};

export default ContextHook;