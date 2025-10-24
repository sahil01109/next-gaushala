"use client";
import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Shell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function toggleSidebar() {
    setSidebarOpen((s) => !s);
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <>
      <Header sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} closeSidebar={closeSidebar} />
     
      <main>{children}</main>
      <Footer toggleSidebar={toggleSidebar} />
    </>
  );
}
