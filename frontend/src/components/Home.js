import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>🌈 Welcome to Rainbow Bridge School</h1>
        <p>Excellence in Education</p>
      </div>

      <div className="content">
        <section className="school-details">
          <h2>About Our School</h2>
          <div className="details-grid">
            <div className="detail-card">
              <h3>Our Mission</h3>
              <p>To provide high-quality education that empowers students to become engaged citizens and leaders in a dynamic world.</p>
            </div>
            <div className="detail-card">
              <h3>Our Vision</h3>
              <p>To create a nurturing learning environment where every student excels academically, socially, and emotionally.</p>
            </div>
            <div className="detail-card">
              <h3>Our Values</h3>
              <p>Integrity, Excellence, Inclusivity, and Innovation - guiding principles that shape our school community.</p>
            </div>
            <div className="detail-card">
              <h3>Founded</h3>
              <p>Established in 2010, our school has been dedicated to transforming lives through education for over a decade.</p>
            </div>
          </div>
        </section>

        <section className="founder-details">
          <h2>Meet Our Founder</h2>
          <div className="founder-card">
            <div className="founder-info">
              <h3>Dr. John Smith</h3>
              <p className="position">Founder & Principal</p>
              <p>With over 30 years of experience in education, Dr. John Smith founded this institution with a vision to revolutionize learning. His dedication to educational excellence and student development has shaped our school into a beacon of quality education.</p>
              <p><strong>Educational Background:</strong> Ph.D. in Education, M.Ed., B.Ed.</p>
              <p><strong>Achievements:</strong> Multiple awards for educational excellence and community service</p>
            </div>
          </div>
        </section>

        <section className="facilities">
          <h2>Our Facilities</h2>
          <div className="facilities-grid">
            <div className="facility-item">
              <h4>Modern Classrooms</h4>
              <p>State-of-the-art learning spaces equipped with latest technology</p>
            </div>
            <div className="facility-item">
              <h4>Science Laboratories</h4>
              <p>Well-equipped labs for practical learning in physics, chemistry, and biology</p>
            </div>
            <div className="facility-item">
              <h4>Computer Center</h4>
              <p>Advanced computer lab with high-speed internet and latest software</p>
            </div>
            <div className="facility-item">
              <h4>Sports Complex</h4>
              <p>Full-sized playground and gymnasium for sports and physical education</p>
            </div>
            <div className="facility-item">
              <h4>Library</h4>
              <p>Extensive collection of books, journals, and digital resources</p>
            </div>
            <div className="facility-item">
              <h4>Cafeteria</h4>
              <p>Nutritious meals and snacks prepared by experienced staff</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;