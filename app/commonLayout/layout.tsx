"use client";

import React  from "react";
import Navbar from "./navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
 

  return (
    <div>
      <div>
        <Navbar />
        <main>{children}</main>
      </div>
    </div>
  );
}