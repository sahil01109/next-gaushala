import Link from 'next/link';

export default function CTASection() {
  return (
    <>
    
      <div className="notification">
    <div className="donor-heading">Donations</div>
    <marquee className="donation-marquee" behavior="scroll" direction="left" scrollamount="7">
      <span>
       Thank you
      <span className="donor-name">john Sharma</span>,
      <span className="donor-name">Rohan Sharma</span>,
      <span className="donor-name"> nam3</span>,
      <span className="donor-name">name n</span>
      and many more for donating! Your support helps feed and care for  stray cows  every day. <span className="donor-highlight"><a href="donations.html">Donate now</a></span>
    </span>
    </marquee>
  </div>


  <section className="cta-section">
    <div className="cta-card">
      <h3>Become a Volunteer</h3>
      <p>Join us to serve and care for gauvansh.</p>
      <a href="#" id="btn">Click Here</a>
    </div>
    <div className="cta-card">
      <h3>Sponsor a Cow</h3>
      <p>Support one cow’s complete care and wellbeing.</p>
      <a href="#" id="btn">Sponsor</a>
    </div>
    <div className="cta-card">
      <h3>Visit Gaushala</h3>
      <p>Experience divine cow seva at our gaushala.</p>
      <a href="#" id="btn">Visit</a>
    </div>
  </section>
 
  <section className="about-section">
    <div className="about-container">
     
      <div className="about-media">
        <div className="about-img-wrapper">
          <img src="img/48.jpg" alt="About Gaushala" />
       
        </div>
      </div>
   
      <div className="about-content">
        <h2 className="about-title">
          <span className="about-icon">✦</span>
          <span className="about-title-text">About Us</span>
          <span className="about-icon">✦</span>
        </h2>
        Baba Barthhari ji Ashram Gaushala situated in Dholadaar Mountaines of Himachal Pradesh at village
        <Link href="https://www.google.com/maps/place/Kutheda+Kherla" style={{ textDecoration: "none", color: "#B8860B" }}
          target="_blank">Kutheda
          Kherla</Link>
        near Pindi dass ashram Amb Distt.Una (HP). This land is a spiritual worship place of so many Sadhu Devotees
        that is Baba Surender Nath ji, Baba Mast Nath ji, and Baba Pindi Nath ji. This Gaushala has started on 2nd
        Feb 2020 by some members of Rudrsansklp society of social Entrepreneurship and welfare registered under HP
        Society Act 2006 in 2012 for providing shelter to injured stray cattle from the surrounding areas. People
        came from different areas of the society and contribute to this Gaushala.

      </div>
    </div>
  </section>
    </>
  )
}
