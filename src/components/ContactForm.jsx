export default function ContactForm() {
  return (
  <>
   <section className="breadcrumbs my-3">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <h2>Contact Us</h2>
            <ol>
              <li><a href="/">Home</a></li>
              <li>Contact us</li>
            </ol>
          </div>
        </div>
      </section>
    <section className="contact-heading-section py-5">
    <div className="container">
      <h1 className="contact-main-heading">Get in Touch </h1>
      <p className="contact-subheading">We are here to answer your questions, accept your support, and welcome your
        feedback. Reach out to us for any queries, donations, or to visit our Gaushala in Himachal Pradesh.</p>
    </div>
  </section>

  <section id="contact" className="contact">
    <div className="container">
      <div className="row">
        <div className="col-lg-5 d-flex align-items-stretch">
          <div className="info w-100">
            <div className="address">
              <i className="bi bi-geo-alt"></i>
              <h4>Location:</h4>
              <p>Kutheda Kherla, Teh. Amb Distt. Una, Himachal Pradesh</p>
            </div>
            <div className="email">
              <i className="bi bi-envelope"></i>
              <h4>Email:</h4>
              <p>Officialgaushala@gmail.com</p>
            </div>
            <div className="phone">
              <i className="bi bi-phone"></i>
              <h4>Call:</h4>
              <p>7018606101</p>
            </div>
            <iframe
  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d502.43857097863486!2d76.13657888409439!3d31.695321531395358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1751366456650!5m2!1sen!2sin"
  width="100%"
  height="290"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>

          </div>
        </div>
        <div className="col-lg-7 mt-5 mt-lg-0 d-flex align-items-stretch">
          <form action="forms/contact.php" method="post" role="form" className="php-email-form">
            <div className="row">
              <div className="form-group col-md-6">
                <label htmlFor="name">Your Name</label>
                <input type="text" name="name" className="form-control" id="name" placeholder="Your Name" required/>
              </div>
              <div className="form-group col-md-6">
                <label htmlFor="email">Your Email</label>
                <input type="email" className="form-control" name="email" id="email" placeholder="Your Email" required/>
              </div>
            </div>
            <div className="form-group mt-3">
              <label htmlFor="subject">Subject</label>
              <input type="text" className="form-control" name="subject" id="subject" placeholder="Subject" required/>
            </div>
            <div className="form-group mt-3">
              <label htmlFor="message">Message</label>
              <textarea className="form-control" name="message" rows="10" placeholder="Your Message" required></textarea>
            </div>
            <div className="my-3">
              <div className="loading">Loading</div>
              <div className="error-message"></div>
              <div className="sent-message">Your message has been sent. Thank you!</div>
            </div>
            <div className="text-center"><button className="btn btn-outline-secondary p-2 m-3 " type="submit">Send
                Message</button></div>
          </form>
        </div>
      </div>
    </div>
  </section>
  
  </>
  )
}
