"use client";
import Link from "next/link";

export default function Footer({ toggleSidebar = () => {} }) {

  return (
    <>
  <footer className="footer">
    <div>
      <h4>Quick Links</h4>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/">About</Link></li>
        <li><Link href="/gallery">Gallery</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </div>
    <div className="footer-links">
      <h4>Our Services</h4>
      <ul>
        <li><i className="bx bx-chevron-right"></i> <a href="/organic-products">Havan Dhoop</a></li>
        <li><i className="bx bx-chevron-right"></i> <a href="/organic-products">Panch Gavya</a></li>
        <li><i className="bx bx-chevron-right"></i> <a href="/organic-products">Fertilizer</a></li>
        <li><i className="bx bx-chevron-right"></i> <a href="/organic-products">Organic Vegitables</a></li>
      </ul>
    </div>
    <div>
      <h4>Contact Us</h4>
      <p>Kutheda Kherla, Amb, Una (HP)</p>
      <p>Email: care@bharathharigaushala.org</p>
      <p>Phone: +91 9876543210</p>
    </div>

    <div className="col-lg-3 col-md-6 footer-links">
      <h4>Our Social Networks</h4>
      <p>Get In Touch Via Social</p>
      <div className="social-links mt-3">
        <a href="#" className="twitter"><i className="bi bi-twitter"></i></a>
        <a href="#" className="facebook"><i className="bi bi-facebook"></i></a>
        <a href="#" className="instagram"><i className="bi bi-instagram"></i></a>
    
      </div>
    </div>

    <div className="container py-4">
      <div className="copyright">
        &copy; Copyright <strong><span>Baba Bharathhari Nath Ji Gaushala </span></strong>. All Rights Reserved
      </div>
      <div className="credits">
        Designed by <a href="">SAHIL KUMAR & PRINCE RANA</a>
      </div>
    </div>
  </footer>


  <nav className="mobile-bottom-nav">
    <Link href="/" className="nav-item">
      <i className="bi bi-house-door"></i>
      <span>Home</span>
    </Link>
    <Link href="/donations" className="nav-item donate-btn">
      <span className="donate-icon"><i className="bi bi-cash-coin"></i></span>
      <span>Donate</span>
    </Link>
  
<Link href="#" className="nav-item" onClick={(e) => { e.preventDefault(); toggleSidebar(); }}>
  <i className="bi bi-list"></i>
  <span>Menu</span>
</Link>
   
  </nav>
    </>
  );
}
