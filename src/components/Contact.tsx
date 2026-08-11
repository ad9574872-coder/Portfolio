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
