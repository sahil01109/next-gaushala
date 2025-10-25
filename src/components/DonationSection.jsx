"use client";
import React, { useState } from "react";

export default function DonationSection() {
  const [donateAmount, setDonateAmount] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  // Set quick donation amount
  function handleSetAmount(value) {
    setDonateAmount(value);
  }

  // Add item to cart
  function handleAddToCart(title, amount) {
    setCart((prev) => {
      const existing = prev[title];
      const updated = {
        ...prev,
        [title]: existing
          ? { ...existing, qty: existing.qty + 1 }
          : { amount, qty: 1 },
      };
      return updated;
    });
  }

  // Change quantity
  function handleChangeQty(title, delta) {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[title]) {
        updated[title].qty += delta;
        if (updated[title].qty <= 0) delete updated[title];
      }
      return updated;
    });
  }

  // Remove item
  function handleRemoveItem(title) {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[title];
      return updated;
    });
  }

  // Calculate totals
  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.amount * item.qty,
    0
  );
  const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);

  // Checkout
  function handleCheckout() {
    if (Object.keys(cart).length === 0) {
      alert("Your donation cart is empty.");
    } else {
      alert(`Thank you! Proceeding to donate ₹${total}.`);
      // Integrate payment gateway here
    }
  }

  return (
    <>
      {/* Floating Cart Icon */}
      <div
        onClick={() => setCartOpen(!cartOpen)}
        id="floating-cart"
      >
        🛒<span style={{ marginLeft: "5px" }}>{count}</span>
      </div>

      {/* Cart Panel */}
      {cartOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "370px",
            height: "100vh",
            background: "#fff",
            boxShadow: "2px 0 8px rgba(0,0,0,0.3)",
            padding: "20px",
            overflowY: "auto",
            zIndex: 999,
          }}
        >
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            style={{
              background: "none",
              border: "none",
              fontSize: "22px",
              float: "right",
              cursor: "pointer",
            }}
          >
            ×
          </button>
          <h5 className="mb-3">Your Donation Cart</h5>

          {Object.keys(cart).length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {Object.keys(cart).map((title) => (
                <li
                  key={title}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px",
                    borderBottom: "1px solid #eee",
                    paddingBottom: "6px",
                  }}
                >
                  <div>
                    <strong>{title}</strong>
                    <br />
                    <small>₹{cart[title].amount}</small>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => handleChangeQty(title, -1)}
                      style={{ margin: "0 4px" }}
                    >
                      −
                    </button>
                    <span>{cart[title].qty}</span>
                    <button
                      type="button"
                      onClick={() => handleChangeQty(title, 1)}
                      style={{ margin: "0 4px" }}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(title)}
                      style={{
                        marginLeft: "8px",
                        border: "none",
                        background: "none",
                        color: "red",
                        fontWeight: "bold",
                        fontSize: "18px",
                        cursor: "pointer",
                      }}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <hr />
          <h6>Total: ₹{total}</h6>
          <button type="button" className="btn btn-success w-100" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      )}

      {/* Donation Section */}
      <div className="container py-4">
        <div className="donate-any py-4 px-3 text-center">
          <h3 className="mb-3 fw-bold" style={{ color: "#3B2B20" }}>
            Donate Any Amount
          </h3>

          <div className="mb-3">
            <button type="button" className="btn quick-amount m-1" onClick={() => handleSetAmount(200)}>
              ₹200+
            </button>
            <button type="button" className="btn quick-amount m-1" onClick={() => handleSetAmount(500)}>
              ₹500+
            </button>
            <button type="button" className="btn quick-amount m-1" onClick={() => handleSetAmount(1000)}>
              ₹1000+
            </button>
          </div>

          <div
            className="input-group mx-auto shadow-sm rounded-pill"
            style={{ maxWidth: "320px", overflow: "hidden" }}
          >
            <span
              className="input-group-text border-0 rounded-start-pill"
              style={{ backgroundColor: "#fff", color: "#3B2B20", fontWeight: 600 }}
            >
              ₹
            </span>
            <input
              type="number"
              value={donateAmount}
              onChange={(e) => setDonateAmount(e.target.value)}
              className="form-control border-0 ps-2"
              placeholder="Enter amount (min ₹150)"
              min="150"
              style={{ boxShadow: "none", color: "#3B2B20" }}
            />
            <button
              type="button"
              className="btn rounded-end-pill fw-semibold"
              style={{
                backgroundColor: "#B8860B",
                color: "white",
                border: "none",
              }}
              onClick={() => {
                if (donateAmount >= 150)
                  alert(`Thank you for donating ₹${donateAmount}!`);
                else alert("Minimum donation amount is ₹150.");
              }}
            >
              Donate
            </button>
          </div>
        </div>

        {/* Sewa Items */}
        <section className="container my-5 sewa-section">
          <h3 className="main-heading mb-4 text-center">Select Your Sewa</h3>

          {/* Medical Category */}
          <h4 className="category-title mb-3 mt-4">🐄 Medical</h4>
          <div className="row g-4">
            {[
              {
                title: "Treatment Of Injured Cow",
                desc: "Medical care for injured cows, essential vaccinations.",
                amount: 250,
                img: "/img/resource/tretment.jpg",
              },
              {
                title: "Gauvansh Arogyam",
                desc: "Two-in-one kit for medical care & disease prevention.",
                amount: 150,
                img: "/img/resource/arogym.png",
              },
              {
                title: "Calcium & Health Tonic",
                desc: "Strengthens and boosts immunity of Gaumata.",
                amount: 180,
                img: "/img/resource/calcium.jpeg",
              },
              {
                title: "Care For Accidental Gauvansh",
                desc: "Emergency recovery and nourishment support.",
                amount: 80,
                img: "/img/slide.jpeg",
              },
            ].map((item) => (
              <div className="col-6 col-md-3" key={item.title}>
                <div className="product-card">
                  <div className="img-box">
                    <img src={item.img} alt={item.title} className="product-img" />
                  </div>
                  <div className="info-box">
                    <h6 className="title">{item.title}</h6>
                    <p className="desc">{item.desc}</p>
                    <div className="bottom">
                      <span className="price">₹{item.amount}</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-golden"
                        onClick={() => handleAddToCart(item.title, item.amount)}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Feed Cow Category */}
          <h4 className="category-title mb-3 mt-5">🌾 Feed Cow</h4>
          <div className="row g-3">
            {[
              {
                title: "Green Fodder",
                desc: "Fresh legume, cereal and grass crops.",
                amount: 250,
                img: "/img/resource/gfodder.jpg",
              },
              {
                title: "Gud - Jaggery",
                desc: "Sweet solid food made from sugarcane juice.",
                amount: 150,
                img: "/img/resource/gud.jpg",
              },
              {
                title: "Khal - Mustard Cake",
                desc: "Nutrient-rich residue after oil extraction.",
                amount: 80,
                img: "/img/resource/mc.jpg",
              },
              {
                title: "Chokar - Wheat Bran",
                desc: "Outer shell of wheat with high fiber.",
                amount: 80,
                img: "/img/resource/chokker.jpg",
              },
            ].map((item) => (
              <div className="col-6 col-md-3" key={item.title}>
                <div className="product-card">
                  <div className="img-box">
                    <img src={item.img} alt={item.title} className="product-img" />
                  </div>
                  <div className="info-box">
                    <h6 className="title">{item.title}</h6>
                    <p className="desc">{item.desc}</p>
                    <div className="bottom">
                      <span className="price">₹{item.amount}</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-golden"
                        onClick={() => handleAddToCart(item.title, item.amount)}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sanskrit Banner */}
        <div className="shloka-banner text-center py-4">
          <h3 style={{ color: "#3B2B20" }}>
            गोमाताः सर्वदेवानां माता च पितरः स्मृताः। <br />
            गोः संरक्षणमस्तु नः कल्याणाय सदा शुभम्॥
          </h3>
          <p>
            गौमाता सभी देवताओं की माता और पितरों के समान मानी गई हैं। <br />
            गौ का संरक्षण हमारे लिए सदा कल्याणकारी और शुभकारी हो।
          </p>
        </div>
      </div>
    </>
  );
}
