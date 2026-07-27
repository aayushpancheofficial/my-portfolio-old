import React from 'react';

function ContactModal() {
  return (
    <div id="contact-modal" className="contact-modal hidden">
      <div className="contact-modal-overlay"></div>
      <div className="contact-modal-content">
        <button id="close-contact-modal" className="close-modal-btn"><i className="ph ph-x"></i></button>
        <h2>Send a <em>message</em></h2>
        <p className="modal-desc">Fill out the form and I'll get back to you within 24 hours.</p>

        <form id="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact-name">YOUR NAME *</label>
              <input type="text" id="contact-name" name="name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">EMAIL *</label>
              <input type="email" id="contact-email" name="email" placeholder="john@example.com" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="contact-subject">SUBJECT</label>
            <input type="text" id="contact-subject" name="subject" placeholder="General Inquiry / Collaboration / Just saying hi" />
          </div>
          <div className="form-group">
            <label htmlFor="contact-message">MESSAGE *</label>
            <textarea id="contact-message" name="message" placeholder="Write your message here..." required rows="4"></textarea>
          </div>
          <button type="submit" className="submit-msg-btn">
            <i className="ph ph-paper-plane-tilt"></i> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactModal;
