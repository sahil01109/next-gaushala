"use client";
import { useState } from "react";
import Link from "next/link";
import "@/assets/vendor/bootstrap-icons/bootstrap-icons.css";
export default function Header({ sidebarOpen = false, toggleSidebar, closeSidebar }) {
  const [openSubmenus, setOpenSubmenus] = useState({});

  function toggleDropdown(key) {
    setOpenSubmenus((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <>
  <div className="top-bar ">
    <div className="menu">
      <button
        id="toggleBtn"
        onClick={toggleSidebar}
        className="toggle-btn"
        style={{ display: sidebarOpen ? "none" : "block" }}
      >
        Menu <i className="bi bi-list"></i>
      </button>
    </div>
    <div className="contact">
      <span>📧 care@bharathharigaushala.org</span>
      <span>📞 +91 9876543210</span>
    </div>
    <div className="actions">
      <select>
        <option>English</option>
        <option>हिंदी</option>
        <option>ਪੰਜਾਬੀ</option>
      </select>
      <Link href="/donations" className="btn donate">
        Donate Now
      </Link>
      <button className="btn login">Login</button>
    </div>
  </div>
  
  <div className={`sidebar ${sidebarOpen ? "open" : ""}`} id="sidebar">
    <div className="sidebar-header">
    <img
     src="/img/logo-removebg-preview(1).png" alt="Gaushala Logo" className="logo"

     style={{ width: "150px", borderRadius: "20%" }}/>
      <button onClick={closeSidebar} id="sidebar-close-btn">✕</button>
    </div>

    <ul>
      <li className="dropdown"> <i className="bi bi-house-door"></i><Link href="/">Home</Link></li>

      <li className="dropdown"> <i className="bi bi-basket"></i><Link href="/organic-products">Organic Products</Link></li>

      <li className="dropdown">  <i className="bi bi-telephone"></i><Link href="/contact">Contact Us</Link></li>

      

      <li className={`has-dropdown ${openSubmenus["members"] ? "open" : ""}`}>
        <div className="dropdown" role="button" onClick={() => toggleDropdown("members") }>
          <span><i className="bi bi-calendar-heart-fill"></i> Members</span>
          <i className="bi bi-chevron-down"></i>
        </div>
        <ul className={`submenu ${openSubmenus["members"] ? "open" : ""}`}>
          <li><Link href="/social"  >Social</Link></li>
          <li><Link href="/society">Society</Link></li>
        </ul>
      </li>

     

      <li className="dropdown">  <i className="bi bi-images"></i><Link href="/gallery">Gallery</Link></li>
    </ul>
  </div>
  <div className={`overlay ${sidebarOpen ? "show" : ""}`} id="overlay" onClick={closeSidebar}></div>
      {/* 🔹 Main Header */}
       <header className="main-header">
    <img
     src="/img/logo.jpg"
    alt="Gaushala Logo"
     
      className="logo"
    />
    <div>
      <h1>Baba Bharathhari Nath Ji Gaushala</h1>
      <p>|| गो सेवा धर्म सेवा ||</p>
    </div>
  </header>
    </>
  );
}
