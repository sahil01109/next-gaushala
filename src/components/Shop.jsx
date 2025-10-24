"use client"
import { useEffect, useState } from 'react'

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

  useEffect(() => {
    // hydrate cart from localStorage
    try {
      const saved = localStorage.getItem('gaushalaCart')
      if (saved) setCart(JSON.parse(saved))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem('gaushalaCart', JSON.stringify(cart)) } catch (e) {}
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
    <section className="container py-6">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Organic Products</h2>
        <button className="btn btn-warning" onClick={openCart}>Cart ({cartCount()})</button>
      </div>

      <h3>Vegetables</h3>
      <div id="productGrid" className="row mb-4">
        {vegList.map(p => (
          <div className="col-6 col-md-3" key={p.name}>
            <div className="product-card card mb-3">
              <img src={p.image} className="card-img-top" alt={p.name} style={{height:120, objectFit:'cover'}} />
              <div className="card-body">
                <h6 className="card-title">{p.name}</h6>
                <div className={`badge ${p.stock? 'bg-success':'bg-secondary'}`}>{p.stock? 'In Stock':'Out of Stock'}</div>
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
              <img src={p.image} className="card-img-top" alt={p.name} style={{height:120, objectFit:'cover'}} />
              <div className="card-body">
                <h6 className="card-title">{p.name}</h6>
                <div className={`badge ${p.stock? 'bg-success':'bg-secondary'}`}>{p.stock? 'In Stock':'Out of Stock'}</div>
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <small className="text-muted">₹{p.price}</small>
                  <button className="btn btn-sm btn-primary" onClick={() => addToCart(p.name, p.price)} disabled={!p.stock}>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Modal */}
      {showModal && (
        <div className="modal-backdrop d-block" style={{zIndex:2000}} onClick={() => setShowModal(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e)=>e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Your Cart</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <div className="modal-body">
                <ul className="list-group mb-3">
                  {Object.keys(cart).length === 0 && <li className="list-group-item">Cart is empty</li>}
                  {Object.keys(cart).map(name => {
                    const it = cart[name]
                    return (
                      <li key={name} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{name}</strong><br/>
                          <small>₹{it.price.toLocaleString('en-IN')}</small>
                        </div>
                        <div className="d-flex align-items-center">
                          <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(name, -1)}>-</button>
                          <span className="mx-2">{it.qty}</span>
                          <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(name, 1)}>+</button>
                          <button className="btn btn-sm btn-danger ms-2" onClick={() => removeItem(name)}>&times;</button>
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <div className="mb-3">
                  <input className="form-control mb-2" placeholder="Your name" value={customer.name} onChange={(e)=>setCustomer({...customer, name: e.target.value})} />
                  <input className="form-control mb-2" placeholder="Phone" value={customer.phone} onChange={(e)=>setCustomer({...customer, phone: e.target.value})} />
                  <textarea className="form-control" placeholder="Address" value={customer.address} onChange={(e)=>setCustomer({...customer, address: e.target.value})} />
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <strong>Total:</strong>
                  <strong>₹{Object.keys(cart).reduce((s,k)=> s + cart[k].price * cart[k].qty, 0).toLocaleString('en-IN')}</strong>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                <button className="btn btn-success" onClick={generatePDF}>Download Bill (PDF)</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
