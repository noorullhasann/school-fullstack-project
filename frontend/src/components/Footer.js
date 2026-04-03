import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Rainbow Bridge</h3>
          <p>Excellence in Education Since 2010</p>
          <p>Committed to transforming lives through quality education and holistic development.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Details</h3>
          <p>
            <strong>Address:</strong><br />
            123 Education Lane<br />
            Learning City, LC 12345
          </p>
          <p>
            <strong>Phone:</strong><br />
            +1 (555) 123-4567<br />
            +1 (555) 987-6543
          </p>
        </div>

        <div className="footer-section">
          <h3>Email & Hours</h3>
          <p>
            <strong>Email:</strong><br />
            info@school.edu<br />
            admissions@school.edu
          </p>
          <p>
            <strong>Office Hours:</strong><br />
            Mon - Fri: 8:00 AM - 4:00 PM<br />
            Sat - Sun: Closed
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Rainbow Bridge School. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;