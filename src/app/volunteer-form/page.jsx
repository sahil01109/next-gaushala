import React from 'react'

function page() {
  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12 col-md-8 mx-auto">
          <div className="card shadow-sm" style={{ borderRadius: 12, background: '#fff' }}>
            <div className="card-body p-4">
              <h2 className="mb-3" style={{ color: '#6A3E2C', fontFamily: 'Cinzel, serif' }}>Volunteer Form</h2>

              <form className="needs-validation" noValidate>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label small">Full name</label>
                  <input type="text" className="form-control form-control-lg" id="name" name="name" placeholder="Your full name" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label small">Email address</label>
                  <input type="email" className="form-control" id="email" name="email" placeholder="you@example.com" />
                  <div className="form-text text-muted">We'll only use this to send confirmations.</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="phone" className="form-label small">Mobile</label>
                  <input type="tel" className="form-control" id="phone" name="phone" placeholder="10-digit mobile number" pattern="[0-9]{10}" required />
                  <div className="form-text text-muted">Enter a valid 10-digit mobile number. We'll contact you on this number.</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label small">Message / Availability</label>
                  <textarea id="message" name="message" className="form-control" rows={4} placeholder="Tell us when you're available and how you'd like to help" required></textarea>
                </div>

                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">We will contact you on the provided mobile number.</small>
                  <button type="submit" className="btn btn-primary" style={{ backgroundColor: '#B8860B', borderColor: '#B8860B', color: '#fff' }}>Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
    