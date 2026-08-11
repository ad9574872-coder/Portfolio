import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> credentials
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech, Computer Science &amp; Information Technology</h4>
                <h5>SOA University, Bhubaneswar</h5>
              </div>
              <h3>2024-2028</h3>
            </div>
            <p>
              Building a strong foundation in software development, data analysis, cloud databases, and scalable web applications.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>12th CBSE - PCM</h4>
                <h5>Valley View School, Jamshedpur, Jharkhand</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed Senior Secondary Education in Physics, Chemistry, and Mathematics.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>10th CBSE</h4>
                <h5>Valley View School, Jamshedpur, Jharkhand</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Completed Secondary Education with strong academic performance in science and mathematics.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Getting Started with Artificial Intelligence</h4>
                <h5>IBM SkillsBuild</h5>
              </div>
              <h3>Mar 2026</h3>
            </div>
            <p>
              Understood AI fundamentals, real-world applications, and how intelligent systems shape the future of technology.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
