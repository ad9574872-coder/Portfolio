import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  if (window.innerWidth <= 1024) return;

  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>NIRMAN 5.0</h4>
                  <p>Robo Race Competition</p>
                </div>
              </div>
              <h4>Silicon University Tech Fest</h4>
              <p>Applied robotics engineering, real-time problem solving, teamwork, and performance optimization under pressure.</p>
            </div>
            <WorkImage image="/images/nirman.jpg" alt="NIRMAN 5.0 Robo Race - Ayush Dutta" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>3D Portfolio App</h4>
                  <p>Web Development</p>
                </div>
              </div>
              <h4>Interactive 3D Web Application</h4>
              <p>Engineered interactive 3D WebGL scenes using React, Three.js, GSAP, and modern UI design practices.</p>
            </div>
            <WorkImage image="/images/3d-app.png" alt="Interactive 3D Web Application" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>Tata Motors</h4>
                  <p>Industrial Internship</p>
                </div>
              </div>
              <h4>Automotive & Industrial Systems</h4>
              <p>Gained hands-on technical exposure to industrial automation, vehicle systems engineering, quality standards, and digital operational workflows.</p>
            </div>
            <WorkImage image="/images/tata_motors.png" alt="Tata Motors Internship" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>04</h3>
                <div>
                  <h4>Smart India Hackathon</h4>
                  <p>National Hackathon</p>
                </div>
              </div>
              <h4>Innovation & Problem Solving</h4>
              <p>Participated in national-level SIH hackathon developing software-driven solutions for real-world industry and governance problem statements under tight deadlines.</p>
            </div>
            <WorkImage image="/images/sih.png" alt="Smart India Hackathon" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
