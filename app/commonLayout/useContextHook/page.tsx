"use client";
import React, { useContext } from "react";
import { ThemeContext } from "./createContext";

const ContextHook = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    return <p>Theme Context not found</p>;
  }
  const { color } = context;


  const newColor="#222222";

  return (
    <>
      <p style={{ backgroundColor: newColor || color }}>Color</p>
    </>
  );
};

export default ContextHook;