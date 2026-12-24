const html = htm.bind(React.createElement);

function Resume() {
  return html`
    <article className="resume">
      <main className="main">
        <header>
          <h1>Le Anh Duy</h1>
          <p className="title">Junior IT Support Analyst  |  Technical Support</p>
          <div className="contact">
            <span className="contact-item">
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 3.7c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1z"/></svg>
              +(84)834143028
            </span>
            <span className="contact-item">
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 13.5 3 7.5V18h18V7.5zm0-2.2L21 5.2V4H3v1.2z"/></svg>
              duyleehp@gmail.com
            </span>
            <span className="contact-item">
              <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6.5 8C7.32843 8 8 7.32843 8 6.5C8 5.67157 7.32843 5 6.5 5C5.67157 5 5 5.67157 5 6.5C5 7.32843 5.67157 8 6.5 8Z" fill="currentColor"/>
                <path d="M5 10C5 9.44772 5.44772 9 6 9H7C7.55228 9 8 9.44771 8 10V18C8 18.5523 7.55228 19 7 19H6C5.44772 19 5 18.5523 5 18V10Z" fill="currentColor"/>
                <path d="M11 19H12C12.5523 19 13 18.5523 13 18V13.5C13 12 16 11 16 13V18.0004C16 18.5527 16.4477 19 17 19H18C18.5523 19 19 18.5523 19 18V12C19 10 17.5 9 15.5 9C13.5 9 13 10.5 13 10.5V10C13 9.44771 12.5523 9 12 9H11C10.4477 9 10 9.44772 10 10V18C10 18.5523 10.4477 19 11 19Z" fill="currentColor"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M20 1C21.6569 1 23 2.34315 23 4V20C23 21.6569 21.6569 23 20 23H4C2.34315 23 1 21.6569 1 20V4C1 2.34315 2.34315 1 4 1H20ZM20 3C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H20Z" fill="currentColor"/>
              </svg>
              <a href="https://www.linkedin.com/in/duy-le-anh-99001223a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </span>
            <span className="contact-item">
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5"/></svg>
              Haiphong
            </span>
          </div>
        </header>

        <section className="section">
          <h2 className="section-title">Summary</h2>
          <p className="summary">IT Support professional with over 2 years of experience in IT operations, technical troubleshooting, and end-user support. Skilled in managing and maintaining Windows, Windows Server, Active Directory, Microsoft 365, network infrastructure, and POS systems. Experienced in hardware and software troubleshooting, system administration, and IT infrastructure support. Strong problem-solving, communication, and collaboration skills, with a proactive approach to resolving technical issues and ensuring smooth daily IT operations.</p>
        </section>

        <section className="section experience">
          <h2 className="section-title">Experience</h2>

          <div className="job">
            <div className="job-head">
              <div>
                <h3 className="job-title">Military Service</h3>
                <p className="job-company">Department C10 – Ministry of Public Security</p>
              </div>
              <div className="job-meta">
                <p className="job-date">02/2025 - 02/2027</p>
                <p className="job-location">Vietnam</p>
              </div>
            </div>
            <ul>
              <li>Monitored and maintained surveillance camera systems to ensure security and operational reliability.</li>
              <li>Processed and managed official documents, reports, and directives from higher authorities.</li>
              <li>Maintained and upgraded technical equipment to improve security and support prisoner management operations.</li>
            </ul>
          </div>

          <div className="job">
            <div className="job-head">
              <div>
                <h3 className="job-title">Information Technology Help Desk</h3>
                <p className="job-company">Công Ty TNHH Dịch Vụ Tư Vấn ERP R&D - XTEK</p>
              </div>
              <div className="job-meta">
                <p className="job-date">03/2023 - 02/2025</p>
                <p className="job-location">Hai Phong City, Vietnam</p>
              </div>
            </div>
            <ul>
              <li>Managed IT operations for AEON Supermarket, one of the largest retail supermarket chains in Northern Vietnam.</li>
              <li>Resolved 200+ tickets monthly, ranking among the Top 20 fastest and highest-volume ticket resolvers in Q1 and Q2 2024.</li>
              <li>Designed an Excel-based IT asset management system to track equipment across warehouses, server rooms, and store locations, reducing asset loss and improving inventory control.</li>
              <li>Nominated as Team Leader for a new branch, serving in an acting leadership role for 4 months and training 20+ IT Support staff from branches nationwide.</li>
              <li>Collaborated with the IT Infrastructure team to deploy network systems, security cameras, and servers for newly opened branches.</li>
              <li>Administered Active Directory user accounts, groups, and access permissions.</li>
              <li>Managed QNAP NAS storage, shared folders, and data backups.</li>
              <li>Deployed and monitored Trellix endpoint security to protect company devices.</li>

            </ul>
          </div>

          <div className="job">
            <div className="job-head">
              <div>
                <h3 className="job-title">Flutter Software Engineer</h3>
                <p className="job-company">Bluebolt Software</p>
              </div>
              <div className="job-meta">
                <p className="job-date">06/2022 - 02/2023</p>
                <p className="job-location">Hai Phong City, Vietnam</p>
              </div>
            </div>
            <ul>
              <li>Developed mobile applications using Flutter, RESTful APIs, HTTPS, and SQL databases.</li>
              <li>Built responsive user interfaces based on Figma designs for e-commerce applications.</li>
              <li>Optimized application performance, improving loading speed by 12%.</li>
              <li>Conducted software testing, debugging, and troubleshooting, improving application efficiency by 18%.</li>
              <li>Led an intern team and collaborated with developers to implement and deliver new features.</li>
            </ul>
          </div>
        </section>

        <section className="section strengths">
          <h2 className="section-title">Strengths</h2>
          <div className="strength-list">
            <div className="strength">
              <div className="strength-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 15 6h5l-2 6 2 6H4l2-6-2-6h5zm0 4.1L10.4 8H8l.8 3.2L7.1 16h9.8l-1.7-4.8L16 8h-2.4z"/></svg>
              </div>
              <div>
                <p className="strength-name">Network Troubleshooting</p>
                <p className="strength-detail">Improved network speed for a client site by optimizing configurations</p>
              </div>
            </div>
            <div className="strength">
              <div className="strength-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 15 6h5l-2 6 2 6H4l2-6-2-6h5zm0 4.1L10.4 8H8l.8 3.2L7.1 16h9.8l-1.7-4.8L16 8h-2.4z"/></svg>
              </div>
              <div>
                <p className="strength-name">Technical Documentation</p>
                <p className="strength-detail">Created comprehensive guides that reduced repetitive service requests by 30%</p>
              </div>
            </div>
            <div className="strength">
              <div className="strength-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2 10.6 20C5.1 15 2 12.2 2 7.9A5.9 5.9 0 0 1 12 6.1a5.9 5.9 0 0 1 10 1.8c0 4.3-3.1 7.1-8.6 12.1z"/></svg>
              </div>
              <div>
                <p className="strength-name">Remote Collaboration</p>
                <p className="strength-detail">Coordinated virtual meetings effectively, ensuring productive team engagements remotely.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          
        </footer>
      </main>

      <aside className="sidebar">
        <section className="sidebar-section education">
          <div className="profile-photo-frame">
            <img src="https://lh3.googleusercontent.com/pw/AP1GczPR_HOrrMcz7ShZo_T1HYZKpHSuz__zlLHAPShqVHnIJGQwB7klDztwsCgPxfwhRlKJmPdiDd1g_DK4UZvSAExmRHzXQk3YmaVxtN9MDAGEpocGsGA=w600-h400-no" alt="Profile photo" />
          </div>
          <h2 className="sidebar-title">Education</h2>
          <div className="sidebar-block">
            <h3 className="sidebar-heading">Bachelor of Science in Computer Software Engineering</h3>
            <p className="school">Vietnam Maritime University</p>
            <div className="period-row">
              <span>08/2018 - 01/2023</span>
              <span>Haiphong, Vietnam</span>
            </div>
          </div>
        </section>

        <section className="sidebar-section">
          <h2 className="sidebar-title">Skills</h2>
          <div className="skills">
            <span className="sidebar-item">Windows OS </span>
            <span className="sidebar-item">Network Troubleshooting</span>
            <span className="sidebar-item">ServiceNow · Active Directory</span>
            <span className="sidebar-item">Office 365</span>
            <span className="sidebar-item">POS Systems</span>
            <span className="sidebar-item">Hardware & Software Troubleshooting</span>
          </div>
        </section>

        <section className="sidebar-section training">
          <h2 className="sidebar-title">Licenses & Certifications</h2>
          <div className="sidebar-block">
            <h3 className="sidebar-heading">Start Writing Prompts like a Pro</h3>
            <p className="issuer">Google · Issued Oct 2025</p>
          </div>
          <div className="sidebar-block">
            <h3 className="sidebar-heading">System Administration and IT Infrastructure Services</h3>
            <p className="issuer">Google · Issued Oct 2025</p>
          </div>
          <div className="sidebar-block">
            <h3 className="sidebar-heading">Introduction to Technical Support</h3>
            <p className="issuer">IBM · Issued Oct 2025</p>
          </div>
          <div className="sidebar-block">
            <h3 className="sidebar-heading">Introduction to Computers</h3>
            <p className="issuer">Microsoft · Issued Oct 2025</p>
          </div>
          <div className="sidebar-block">
            <h3 className="sidebar-heading">Technical Support Fundamentals</h3>
            <p className="issuer">Google · Issued Oct 2025</p>
          </div>
        </section>

        <section className="sidebar-section">
          <h2 className="sidebar-title">Interests</h2>
          <div className="interest">
            <h3 className="interest-name">Technical Problem Solving</h3>
            <p className="interest-copy">Passionate about exploring emerging technologies, learning new troubleshooting techniques, and discovering innovative approaches to technical challenges and repairs.</p>
          </div>
          <div className="interest">
            <h3 className="interest-name">Sports & Fitness</h3>
            <p className="interest-copy">Enjoy staying active through sports and physical activities, with a strong focus on maintaining health and physical well-being.</p>
          </div>
          <div className="interest">
            <h3 className="interest-name">Dancing</h3>
            <p className="interest-copy">Enthusiastic about dancing, exploring different dance styles, and expressing creativity through movement.</p>
          </div>
        </section>
      </aside>
    </article>
  `;
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${Resume} />`);
