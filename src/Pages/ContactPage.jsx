import { useState } from 'react'

function ContactPage() {
  const [sent, setSent] = useState(false)
  const submit = (e) => { e.preventDefault(); setSent(true); e.target.reset() }
  return (
    <>
      <div className="page-heading"><div className="container"><span className="breadcrumb">Home / Contact Us</span><h3>Contact Us</h3></div></div>
      <div className="contact-page section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="section-heading"><h6>| Contact Us</h6><h2>Get In Touch With Our Agents</h2></div>
              <p>Send us a message about any product or visit. This demo form does not send anything – it shows a controlled submit with <code>preventDefault()</code>.</p>
              <div className="item phone"><i className="fa fa-phone"></i> 010-020-0340 <span>Phone Number</span></div>
              <div className="item email"><i className="fa fa-envelope"></i> info@villa-store.example <span>Business Email</span></div>
            </div>
            <div className="col-lg-6">
              <form id="contact-form" onSubmit={submit}>
                <label>Full Name</label><input className="form-control" required placeholder="Your Name..." />
                <label>Email Address</label><input type="email" className="form-control" required placeholder="Your E-mail..." />
                <label>Subject</label><input className="form-control" placeholder="Subject..." />
                <label>Message</label><textarea className="form-control" rows="5" placeholder="Your Message"></textarea>
                <button className="main-button mt-3" type="submit">Send Message</button>
                {sent && <div className="alert alert-success mt-3">Thank you! Your message was received.</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default ContactPage
