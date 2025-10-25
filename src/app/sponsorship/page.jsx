"use client";

import { useState } from "react";
import "@/assets/vendor/bootstrap/css/bootstrap.min.css";

export default function SponsorshipPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "", message: "" });

  const handleShow = (pkg) => {
    setSelectedPackage(pkg);
    setForm((f) => ({ ...f, type: pkg?.type || "" }));
    setShowModal(true);
  };
  const handleClose = () => {
    setShowModal(false);
    setSelectedPackage(null);
  };

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // basic validation
    if (!form.name.trim()) return alert('Please enter your full name.');
    const phoneDigits = (form.phone || "").replace(/\D/g, '');
    if (phoneDigits.length !== 10) return alert('Please enter a valid 10-digit phone number.');
    if (!form.type) return alert('Please select a sponsorship type.');

    // TODO: send to API / payment gateway
    alert(`Thank you ${form.name}! We received your sponsorship request for ${form.type}.`);
    setForm({ name: "", email: "", phone: "", type: "", message: "" });
    handleClose();
  }

  return (
    <div style={{ backgroundColor: "#F5EFE4", color: "#3B2B20"}}>
      {/* Hero Section */}
      <section
        className="hero text-white"
        style={{
          background: "url('/img/cowshelter.jpg') center/cover no-repeat",
          borderRadius: "0 0 30px 30px",
          padding: '3.5rem 0'
        }}
      >
        <div className="carousel-overlay text-center" style={{ left: '50%', transform: 'translateX(-50%)', maxWidth: '80%' }}>
          <h1 className="display-5 fw-bold">🐄 Sponsor a Cow</h1>
          <p className="lead">Extend your love and support for our sacred cows. Your seva sustains their life and brings blessings to yours.</p>
          <a href="#sponsorship" className="btn btn-light mt-3">View Sponsorship Options</a>
        </div>
      </section>

      {/* Sponsorship Section */}
      <section id="sponsorship" className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Sponsorship Categories</h2>
            <div className="donor-heading mx-auto" style={{ display: 'inline-block' }}>Sponsorship Categories</div>
            <p className="text-muted mt-3">Choose the seva that suits your devotion.</p>
          </div>

          <div className="row g-4">
          {[
            {
              type: "Full Cow Sponsorship",
              duration: "1 Year",
              amount: "₹11,000",
              desc: "Covers complete care for one cow — including food, shelter, and healthcare.",
            },
            {
              type: "Half Sponsorship",
              duration: "6 Months",
              amount: "₹5,500",
              desc: "Partial support for the care and feeding of one cow.",
            },
            {
              type: "Monthly Sponsorship",
              duration: "1 Month",
              amount: "₹1,000",
              desc: "Feeds and cares for one cow for an entire month.",
            },
            {
              type: "Daily Seva",
              duration: "1 Day",
              amount: "₹151",
              desc: "Support daily feeding and care of cows for one day.",
            },
            {
              type: "Fodder Donation",
              duration: "One-time",
              amount: "₹501",
              desc: "Helps us buy green grass, hay, and other nutritious fodder.",
            },
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card text-center p-4 h-100 shadow-sm border-0" style={{ borderRadius: "20px" }}>
                <h4 className="fw-bold">{item.type}</h4>
                <p className="text-muted">Duration: {item.duration}</p>
                <h5 className="fw-bold mb-3" style={{ color: "#B8860B" }}>
                  {item.amount}
                </h5>
                <p>{item.desc}</p>
                <button className="btn btn-block mt-2 w-100" onClick={() => handleShow(item)} style={{ background: "#B8860B", border: "none", color: '#fff' }}>
                  Sponsor Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Custom Modal Form (drawer) */}
      {showModal && (
        <div className="overlay show" style={{ position: 'fixed', inset: 0, zIndex: 1050 }} onClick={handleClose}>
          <div role="dialog" aria-modal="true" className="d-flex justify-content-center align-items-start" style={{ paddingTop: 60 }} onClick={(e) => e.stopPropagation()}>
            <div className="card shadow-lg" style={{ width: '100%', maxWidth: 600, borderRadius: 14 }}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">🙏 Sponsor a Cow</h5>
                  <button className="btn-close" onClick={handleClose} />
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label small">Full Name</label>
                    <input name="name" value={form.name} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small">Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small">Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="10-digit mobile" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Sponsorship Type</label>
                    <select name="type" value={form.type} onChange={handleChange} className="form-select">
                      <option value="">Select Type</option>
                      <option>Full Cow Sponsorship (₹11,000)</option>
                      <option>Half Sponsorship (₹5,500)</option>
                      <option>Monthly Sponsorship (₹1,000)</option>
                      <option>Daily Seva (₹151)</option>
                      <option>Fodder Donation (₹501)</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Message (optional)</label>
                    <textarea name="message" value={form.message} onChange={handleChange} className="form-control" rows={2} placeholder="Write your blessings or wishes..."></textarea>
                  </div>

                  <div className="d-grid">
                    <button type="submit" className="btn" style={{ background: '#B8860B', color: '#fff', border: 'none' }}>
                      Proceed to Donate
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Our Sponsors */}
      <section className="container bg-white rounded-4 shadow p-5 my-5">
        <h3 className="text-center mb-4">🌸 Our Cow Sponsors</h3>
        <div className="row text-center g-4">
          {[
            { name: "Sharma Family", seva: "Full Cow - 2025" },
            { name: "Anita Devi", seva: "Monthly Sponsorship - 2025" },
            { name: "Rohan & Priya", seva: "Daily Seva - October 2025" },
            { name: "Singh Family", seva: "Fodder Donation - 2025" },
          ].map((s, i) => (
            <div className="col-md-3" key={i}>
              <div className="border rounded-4 p-3 bg-light">
                <h6>{s.name}</h6>
                <small>{s.seva}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

 
    </div>
  );
}
