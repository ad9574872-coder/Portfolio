import { MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:ad9574872@gmail.com" data-cursor="disable">
                ad9574872@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919771843923" data-cursor="disable">
                +91 97718 43923
              </a>
            </p>
            <h4>Social Media</h4>
            <p>
              <a
                href="https://github.com/ad9574872-coder"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                GitHub
              </a>{" "}
              |{" "}
              <a
                href="https://www.linkedin.com/in/ayush-dutta-712b50337?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                LinkedIn
              </a>{" "}
              |{" "}
              <a
                href="https://www.instagram.com/itzz_ayush101?igsi=MW9jMDhnOXRub3M4"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                Instagram
              </a>
            </p>
            <h4>Personal Details</h4>
            <p>
              DOB: 25 April, 2006
              <br />
              Languages: English, Hindi, Bengali
            </p>
          </div>
          <div className="contact-box">
            <h2>
              Let&apos;s build something <br /> <span>meaningful.</span>
            </h2>
            <h5>
              <MdCopyright /> 2026 Ayush Dutta
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
