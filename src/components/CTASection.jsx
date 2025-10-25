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
      <Link href="volunteer-form" id="btn">Click Here</Link>
    </div>
    <div className="cta-card">
      <h3>Sponsor a Cow</h3>
      <p>Support one cow’s complete care and wellbeing.</p>
      <Link href="sponsorship" id="btn">Sponsor</Link>
    </div>
    <div className="cta-card">
      <h3>Visit Gaushala</h3>
      <p>Experience divine cow seva at our gaushala.</p>
      <Link href="https://www.google.com/maps/place/%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%BE+%E0%A4%AD%E0%A4%B0%E0%A4%A5%E0%A4%B0%E0%A5%80+%E0%A4%97%E0%A5%8C+%E0%A4%86%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A4%AE/@31.6941549,76.1345779,799m/data=!3m1!1e3!4m15!1m8!3m7!1s0x391b2226cf179d25:0xa09ec16e01d4b96a!2sKuthera+Kherla,+Amb,+Himachal+Pradesh+177203!3b1!8m2!3d31.6852384!4d76.1151758!16s%2Fg%2F1q5bvfgwf!3m5!1s0x391b2300027d0855:0x6103c4fdd373e419!8m2!3d31.6951682!4d76.1367958!16s%2Fg%2F11vrvgtpnk?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D" target='_blank' id="btn">Visit</Link>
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
        <Link href="https://www.google.com/maps/place/%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%BE+%E0%A4%AD%E0%A4%B0%E0%A4%A5%E0%A4%B0%E0%A5%80+%E0%A4%97%E0%A5%8C+%E0%A4%86%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A4%AE/@31.6941549,76.1345779,799m/data=!3m1!1e3!4m15!1m8!3m7!1s0x391b2226cf179d25:0xa09ec16e01d4b96a!2sKuthera+Kherla,+Amb,+Himachal+Pradesh+177203!3b1!8m2!3d31.6852384!4d76.1151758!16s%2Fg%2F1q5bvfgwf!3m5!1s0x391b2300027d0855:0x6103c4fdd373e419!8m2!3d31.6951682!4d76.1367958!16s%2Fg%2F11vrvgtpnk?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D" style={{ textDecoration: "none", color: "#B8860B" }}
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
