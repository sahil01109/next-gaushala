"use client"
import { useEffect, useState } from 'react'
import { jsPDF } from 'jspdf'

const vegList = [
  { name: "Fresh Vegetables", price: 60, image: "/img/potatoe.jpg", stock: true },
  { name: "Spinach", price: 150, image: "/img/spinach.jpg", stock: true },
  { name: "Havan Dhoop Sticks", price: 80, image: "/img/hdhoop.jpg", stock: false },
  { name: "Panchgavya Product", price: 120, image: "/img/panchgavya.jpg", stock: true },
]

const panchgvyaList = [
  { name: "Cow Milk", price: 70, image: "/img/milk.jpg", stock: true },
  { name: "Dahi", price: 50, image: "/img/curd.jpg", stock: true },
  { name: "Ghee", price: 1000, image: "/img/ghee.jpg", stock: true },
  { name: "Cow Urine", price: 70, image: "/img/milk.jpg", stock: true },
  { name: "Cow dung", price: 70, image: "/img/milk.jpg", stock: true },
]

export default function Shop() {
  const [cart, setCart] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' })
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [enteredOtp, setEnteredOtp] = useState('')
  const [resendTimer, setResendTimer] = useState(0)
  const total = Object.keys(cart).reduce(
    (s, k) => s + cart[k].price * cart[k].qty,
    0
  );
  useEffect(() => {
    // hydrate cart from localStorage
    try {
      const saved = localStorage.getItem('gaushalaCart')
      if (saved) setCart(JSON.parse(saved))
    } catch (e) { }
  }, [])

  useEffect(() => {
    try { localStorage.setItem('gaushalaCart', JSON.stringify(cart)) } catch (e) { }
  }, [cart])

  function addToCart(name, price) {
    setCart(prev => {
      const next = { ...prev }
      if (next[name]) next[name].qty += 1
      else next[name] = { price, qty: 1 }
      return next
    })
  }

  function removeItem(name) {
    setCart(prev => {
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  function changeQty(name, delta) {
    setCart(prev => {
      const next = { ...prev }
      if (!next[name]) return next
      next[name].qty += delta
      if (next[name].qty <= 0) delete next[name]
      return next
    })
  }

  function cartCount() {
    return Object.values(cart).reduce((s, it) => s + it.qty, 0)
  }

  function openCart() {
    setShowModal(true)
  }
  function sendOtp() {
    const plain = (customer.phone || '').replace(/\D/g, '')
    if (plain.length !== 10) {
      alert('Enter a valid 10-digit mobile number')
      return
    }
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString() // 6-digit
    setOtp(generatedOtp)
    setOtpSent(true)
    setResendTimer(30)
    // In production replace the alert with an SMS API call
    alert(`OTP sent: ${generatedOtp}`)
  }

  function verifyOtp() {
    if (enteredOtp === otp) {
      alert('OTP verified! Your order is placed.')
      // generate a simple receipt and clear
      try { generatePDF() } catch (e) { /* ignore */ }
      setShowModal(false)
      setOtpSent(false)
      setEnteredOtp('')
      setOtp('')
      setCart({})
      setResendTimer(0)
    } else {
      alert('Incorrect OTP. Please try again.')
    }
  }

  // OTP countdown timer for resend
  useEffect(() => {
    let t = null
    if (otpSent && resendTimer > 0) {
      t = setInterval(() => setResendTimer(s => Math.max(0, s - 1)), 1000)
    }
    return () => { if (t) clearInterval(t) }
  }, [otpSent, resendTimer])

  function handleCheckout() {
    if (Object.keys(cart).length === 0) {
      alert('Your cart is empty')
      return
    }
    if (!customer.name || !customer.name.trim()) {
      alert('Please enter your name')
      return
    }
    const plain = (customer.phone || '').replace(/\D/g, '')
    if (plain.length !== 10) {
      alert('Please enter a valid 10-digit phone number')
      return
    }
    if (!customer.address || !customer.address.trim()) {
      alert('Please enter your delivery address')
      return
    }
    // All good: send OTP
    sendOtp()
  }
  async function generatePDF() {
    try {
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF()

      const name = customer.name || 'N/A'
      const phone = customer.phone || 'N/A'
      const address = customer.address || 'N/A'
      let y = 20
      doc.setFontSize(16)
      doc.text('Baba Bharathhari Ji Gaushala', 20, y); y += 10
      doc.setFontSize(12)
      doc.text(`Customer: ${name}`, 20, y); y += 8
      doc.text(`Phone: ${phone}`, 20, y); y += 8
      doc.text(`Address: ${address}`, 20, y); y += 12
      doc.text('Items:', 20, y); y += 8

      let total = 0
      Object.keys(cart).forEach(k => {
        const it = cart[k]
        doc.text(`${k} x${it.qty} - ₹${(it.price * it.qty).toLocaleString('en-IN')}`, 25, y)
        y += 8
        total += it.price * it.qty
      })

      y += 8
      doc.setFont('helvetica', 'bold')
      doc.text(`Total: ₹${total.toLocaleString('en-IN')}`, 20, y)
      doc.save('Gaushala_Receipt.pdf')
    } catch (e) {
      console.error('generatePDF failed', e)
      alert('PDF generation failed')
    }
  }

  return (
    <section className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Organic Products</h2>

      </div>
      <div id='floating-cart'
        onClick={openCart}

      >
        🛒<span style={{ marginLeft: "5px" }}>{cartCount()}</span>
      </div>
      <h3>Vegetables</h3>
      <div id="productGrid" className="row mb-4">
        {vegList.map(p => (
          <div className="col-6 col-md-3" key={p.name}>
            <div className="product-card card mb-3">
              <img src={p.image} className="card-img-top" alt={p.name} style={{ height: 120, objectFit: 'cover' }} />
              <div className="card-body">
                <h6 className="card-title">{p.name}</h6>
                <div className={`badge ${p.stock ? 'bg-success' : 'bg-secondary'}`}>{p.stock ? 'In Stock' : 'Out of Stock'}</div>
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <small className="text-muted">₹{p.price}/kg</small>
                  <button className="btn btn-sm btn-primary" onClick={() => addToCart(p.name, p.price)} disabled={!p.stock}>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3>Panchgavya</h3>
      <div id="panchgvyagrid" className="row mb-4">
        {panchgvyaList.map(p => (
          <div className="col-6 col-md-3" key={p.name}>
            <div className="product-card card mb-3">
              <img src={p.image} className="card-img-top" alt={p.name} style={{ height: 120, objectFit: 'cover' }} />
              <div className="card-body">
                <h6 className="card-title">{p.name}</h6>
                <div className={`badge ${p.stock ? 'bg-success' : 'bg-secondary'}`}>{p.stock ? 'In Stock' : 'Out of Stock'}</div>
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <small className="text-muted">₹{p.price}</small>
                  <button className="btn btn-sm btn-primary" onClick={() => addToCart(p.name, p.price)} disabled={!p.stock}>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Drawer */}
      {showModal && (
        <div
          className="drawer-backdrop"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            height: '100vh',
            background: 'rgba(0,0,0,0.3)',
            zIndex: 999,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setShowModal(false)}
        >
          <aside
            className="order-drawer bg-white"
            style={{
              width: '380px',
              maxWidth: '100%',
              height: '100%',
              padding: 20,
              boxShadow: '-6px 0 20px rgba(0,0,0,0.2)',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">🛒 Your Order</h5>
              <button className="btn-close" onClick={() => setShowModal(false)} />
            </div>

            {/* Items summary */}
            <div>
              {Object.keys(cart).length === 0 ? (
                <div className="text-center text-muted py-4">Your cart is empty</div>
              ) : (
                <ul className="list-group mb-3">
                  {Object.keys(cart).map((name) => {
                    const it = cart[name]
                    return (
                      <li key={name} className="list-group-item d-flex">
                        <div style={{ width: 64, height: 48, background: '#f5f5f5', marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6 }}>
                          <img src={'/img/potatoe.jpg'} alt={name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div className="fw-semibold">{name}</div>
                          <div className="text-muted small">₹{it.price.toLocaleString('en-IN')} × {it.qty} = ₹{(it.price * it.qty).toLocaleString('en-IN')}</div>
                        </div>
                        <div className="d-flex flex-column align-items-end">
                          <div className="d-flex">
                            <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(name, -1)}>-</button>
                            <div className="px-2 align-self-center">{it.qty}</div>
                            <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(name, 1)}>+</button>
                          </div>
                          <button className="btn btn-sm btn-link text-danger mt-2" onClick={() => removeItem(name)}>Remove</button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Form */}
            <div className="mb-3">
              <label className="form-label small">Name</label>
              <input className="form-control mb-2" placeholder="Full name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />

              <label className="form-label small">Phone</label>
              <input className="form-control mb-2" placeholder="10-digit mobile" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} disabled={otpSent} />

              {otpSent && (
                <div className="mb-2">
                  <label className="form-label small">Enter OTP</label>
                  <div className="d-flex">
                    <input className="form-control me-2" placeholder="6-digit OTP" value={enteredOtp} onChange={(e) => setEnteredOtp(e.target.value)} />
                    <button className="btn btn-outline-secondary" onClick={() => { setEnteredOtp(''); setOtp(''); setOtpSent(false); setResendTimer(0) }}>Cancel</button>
                  </div>
                  <div className="small text-muted mt-1">
                    {resendTimer > 0 ? `You can resend OTP in ${resendTimer}s` : 'Did not receive? You can resend.'}
                  </div>
                </div>
              )}

              <label className="form-label small">Address</label>
              <textarea className="form-control" rows={3} placeholder="Delivery address" value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
            </div>

            <div className="d-flex justify-content-between align-items-center border-top pt-2 mt-2">
              <div>
                <div className="small text-muted">Items:</div>
                <strong>₹{total.toLocaleString('en-IN')}</strong>
              </div>
              <div className="text-end">
                {!otpSent ? (
                  <button className="btn btn-primary" onClick={handleCheckout} disabled={Object.keys(cart).length === 0}>Checkout & Send OTP</button>
                ) : (
                  <div className="d-flex">
                    <button className="btn btn-success me-2" onClick={verifyOtp}>Verify & Place Order</button>
                    <button className="btn btn-outline-secondary" onClick={() => { if (resendTimer === 0) sendOtp(); }} disabled={resendTimer > 0}>Resend OTP</button>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
